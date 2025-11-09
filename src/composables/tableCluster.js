import { clusters, ListNameClusters, ListQuestions, topicsRouteQuestions } from "@/variables/clusters";

const n_columns = Object.values(ListQuestions).reduce((acc, list_type_question) => acc+list_type_question.length, 0);
export function usetableCluster(nameCluster) {
  const contentCluster = clusters[nameCluster];
  const n_rows = contentCluster.reduce((acc, block) =>
    acc + block.activities.length, 0);
  
  const n_scores= ListNameClusters.length;
  const n_topics = topicsRouteQuestions.length
  /**
   * 
   * @param {string []} ListNameCollections 
   * @returns 
   */
  const getTable = (ListNameCollections) => {
    const rows = Array.from({ length: n_rows }, () => {
      return Array.from({ length: n_columns}, () => {
        const cell = {};
        ListNameCollections.forEach(nameCollection => {
          cell[nameCollection] = 0;
        });
        return cell;
      });
    });
    const tableCheck = getTableCheck(ListNameCollections);
    const table = rows.map((row, i) => row.concat(tableCheck[i]));
    return table;
  }
  const getTableDev = (ListNameCollections, value) => {
    const rows = Array.from({ length: n_rows }, () => {
      return Array.from({ length: n_columns }, () => {
        const cell = {};
        ListNameCollections.forEach(nameCollection => {
          cell[nameCollection] = value;
        });
        return cell;
      });
    });
    const tableCheck = getTableCheck(ListNameCollections);
    const table = rows.map((row, i) => row.concat(tableCheck[i]));
    return table;
  }

  const getTableCheck = (ListNameCollections)=>{
    const rows = Array.from({ length: n_rows }, () => {
      return Array.from({ length: n_topics }, () => {
        const cell = {};
        ListNameCollections.forEach(nameCollection => {
          cell[nameCollection] = false;
        });
        return cell;
      });
    });

    return rows;
  }

  return {
    n_rows,
    n_columns,
    n_scores,
    getTable,
    getTableDev, 
    getTableCheck
  };
}