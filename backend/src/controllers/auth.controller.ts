import { JWT_SECRET } from "../config/config";
import User from "../models/User";
import jwt from "jsonwebtoken";
import { Request, Response } from "express";
import { deliveryEmail } from "../services/EmailService";

export const sendMagicLink = async (req: Request, res: Response) => {
  const { email, url } = req.body;

  if (!email) {
    return res.status(400).json({ error: "Email is required" });
  }

  try {
    // Crear o buscar al usuario en la base de datos
    let user = await User.findOne({ email });
    if (!user) {
      user = new User({ email });
      await user.save();
    }

    // Generar un token JWT
    const token = jwt.sign({ email }, JWT_SECRET, { expiresIn: "15m" });

    // Crear el enlace mágico
    const magicLink = `${url}?token=${token}`;

    console.log(magicLink);
    // Formatear la fecha
    const requestDate = new Date().toUTCString();

    // Configurar el contenido del correo
    const emailBody = `
    <p>Hello,</p>
    
    <p>We received a request to sign in to ReMAP using this email address, at ${requestDate}. If you want to sign in with your <strong>${email}</strong> account, click this temporal link:</p>
    
    <p><a href="${magicLink}" style="background-color: #007bff; color: #fff; padding: 10px 15px; text-decoration: none; border-radius: 5px; display: inline-block;">Sign in to ReMAP</a></p>
    
    <p>If you did not request this temporal link, you can safely ignore this email.</p>
    
    <p>Thanks,<br>The ReMAP Team</p>
    `;

    // Enviar el correo

    await deliveryEmail(email, "Sign in to ReMAP", emailBody);

    res.status(200).json({ message: "Magic link sent" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Error sending magic link" });
  }
};

export const verifyMagicLink = async (req: Request, res: Response) => {
  const { token } = req.query;

  if (!token) {
    return res.status(400).json({ error: "Token is required" });
  }

  try {
    // Verificar el token de la URL
    const decoded = jwt.verify(token as string, JWT_SECRET) as {
      email: string;
    };
    const user = await User.findOne({ email: decoded.email });

    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }

    // Generar un token de sesión
    const sessionToken = jwt.sign(
      { id: user._id, email: user.email },
      JWT_SECRET,
      { expiresIn: "14d" }
    );

    // Responder con el token y la información del usuario
    res.status(200).json({
      message: "Logged in successfully",
      token: sessionToken,
      user: {
        id: user._id,
        email: user.email,
      },
    });
  } catch (error) {
    console.error("Error verifying magic link:", error);
    res.status(401).json({ error: "Invalid or expired token" });
  }
};
