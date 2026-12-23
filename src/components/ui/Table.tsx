import React from 'react';

export interface TableColumn<T> {
  key: string;
  header: string;
  align?: 'left' | 'right' | 'center';
  render: (row: T) => React.ReactNode;
}

export interface TableProps<T> {
  columns: TableColumn<T>[];
  data: T[];
  keyExtractor: (row: T) => string;
  emptyMessage?: string;
  paginationText?: string;
}

const ALIGN_CLASSES: Record<'left' | 'right' | 'center', string> = {
  left: 'text-left',
  right: 'text-right tabular-nums',
  center: 'text-center tabular-nums',
};

export function Table<T>({
  columns,
  data,
  keyExtractor,
  emptyMessage = 'Belum ada data untuk ditampilkan.',
  paginationText,
}: TableProps<T>) {
  return (
    <div className="bg-white rounded-lg border border-light-outline-variant/60 shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-light-surface-container-low border-b border-light-outline-variant/60">
              {columns.map((col) => (
                <th
                  key={col.key}
                  scope="col"
                  className={`px-4 py-3 text-label-sm uppercase tracking-wide text-light-on-surface-variant whitespace-nowrap ${
                    ALIGN_CLASSES[col.align ?? 'left']
                  }`}
                >
                  {col.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-light-outline-variant/40">
            {data.length === 0 ? (
              <tr>
                <td
                  colSpan={columns.length}
                  className="px-4 py-8 text-center text-body-md text-light-on-surface-variant"
                >
                  {emptyMessage}
                </td>
              </tr>
            ) : (
              data.map((row) => (
                <tr
                  key={keyExtractor(row)}
                  className="hover:bg-light-surface-container-low/50 transition-colors duration-state-change"
                >
                  {columns.map((col) => (
                    <td
                      key={col.key}
                      className={`px-4 py-3.5 text-body-md text-light-on-surface whitespace-nowrap ${
                        ALIGN_CLASSES[col.align ?? 'left']
                      }`}
                    >
                      {col.render(row)}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      {paginationText ? (
        <div className="border-t border-light-outline-variant/60 px-4 py-3 text-label-sm text-light-on-surface-variant">
          {paginationText}
        </div>
      ) : null}
    </div>
  );
}
