import cron from "node-cron";
import Collection, { ICollection } from "../models/Collection";
import { COLLECTION_LIFESPAN } from "./config";
import User from "../models/User";
import { deliveryEmail } from "../services/EmailService";

// Tarea programada
cron.schedule("0 0 * * 1", async () => {
  console.log("Executing scheduled task: Collection review");

  try {
    const currentDate = new Date();
    const lifespan = parseInt(COLLECTION_LIFESPAN as string, 10);

    // Encuentra colecciones que necesitan advertencia o eliminación
    const collections: ICollection[] = await Collection.find();

    // Agrupar colecciones por propietario
    const collectionsByOwner: Record<string, ICollection[]> = {};

    for (const collection of collections) {
      const createdAt = new Date(collection.createdAt);

      // Calcula las fechas de eliminación y advertencia
      const deletionDate = new Date(createdAt);
      deletionDate.setDate(deletionDate.getDate() + lifespan);

      const warningDate = new Date(deletionDate);
      warningDate.setDate(warningDate.getDate() - 14);

      // Si la fecha actual está dentro del rango de advertencia, se agrupa por propietario
      if (currentDate >= warningDate && currentDate < deletionDate) {
        if (collection.owner === null && collection.collaborators) {
          // Si el propietario es null, recorrer los colaboradores
          for (const collaborator of collection.collaborators) {
            if (!collectionsByOwner[collaborator]) {
              collectionsByOwner[collaborator] = [];
            }
            collectionsByOwner[collaborator].push(collection);
          }
        } else if (collection.owner) {
          // Si tiene un propietario, se agrupa por propietario
          if (!collectionsByOwner[collection.owner]) {
            collectionsByOwner[collection.owner] = [];
          }
          collectionsByOwner[collection.owner].push(collection);
        }
      }

      // Si la fecha actual es después de la fecha de eliminación, eliminar la colección
      if (currentDate >= deletionDate) {
        await Collection.deleteOne({ _id: collection._id });
        console.log(`Collection "${collection.name}" deleted.`);
      }
    }

    // Enviar correos electrónicos a los propietarios con colecciones próximas a eliminar
    for (const owner in collectionsByOwner) {
      const user = await User.findById(owner);
      if (user && user.email) {
        const userCollections = collectionsByOwner[owner];
        const collectionList = userCollections
          .map(
            (collection) =>
              `- ${collection.name} (Created on: ${new Date(
                collection.createdAt
              ).toLocaleDateString()})`
          )
          .join("\n");

        const emailBody = `
          <p>Dear user,</p>
          
          <p>The following collections will be deleted in 2 weeks or less:</p>
          
          <p>${collectionList.replace(/\n/g, "<br>")}</p>
          
          <p>Please download your collections if you wish to keep them.</p>
          
          <p>Best regards,<br>The ReMAP Team</p>
                  `;

        await deliveryEmail(
          user.email,
          "Reminder: Your collections will be deleted in 2 weeks or less",
          emailBody
        );
        console.log(`Warning email sent to ${owner}`);
      } else {
        console.log(`No email found for user with ID: ${owner}`);
      }
    }
  } catch (error) {
    console.error("Error executing scheduled task:", error);
  }
});

export default cron;
