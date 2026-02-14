/**
 * .csv を import したときの型（plugins/csv-loader の出力）
 */
declare module '*.csv' {
  const data: Record<string, string>[];
  export default data;
}
