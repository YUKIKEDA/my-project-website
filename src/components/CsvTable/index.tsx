import React from 'react';
import styles from './styles.module.css';

/** CSV を import したときの1行分（ヘッダー名をキー、値を文字列） */
export type CsvRow = Record<string, string>;

export type CsvTableProps = {
  /** CSV の配列（各要素はヘッダー名をキーとするオブジェクト） */
  data: CsvRow[];
  /** テーブルに付けるクラス名 */
  className?: string;
};

/**
 * CSV を表形式で表示するコンポーネント。
 *
 * 使い方（MDX）:
 *   import CsvTable from '@site/src/components/CsvTable';
 *   import myCsvData from './data.csv';
 *   <CsvTable data={myCsvData} />
 */
export default function CsvTable({data, className}: CsvTableProps): React.ReactElement {
  if (!data || data.length === 0) {
    return (
      <div className={className}>
        <p className={styles.empty}>表示するデータがありません。</p>
      </div>
    );
  }

  const headers = Object.keys(data[0]!);

  return (
    <div className={styles.wrapper}>
      <table className={className ? `${styles.table} ${className}` : styles.table}>
        <thead>
          <tr>
            {headers.map((key) => (
              <th key={key} className={styles.th}>
                {key}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, i) => (
            <tr key={i}>
              {headers.map((key) => (
                <td key={key} className={styles.td}>
                  {row[key] ?? ''}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
