import {
    Table,
    TableBody,
    TableCell,
    TableRow,
  } from "@/components/ui/table";

  
  export function TableList({TableHeaderCols, renderRow, data}: {
    TableHeaderCols: React.ReactNode 
    data: any[],
    renderRow: (item: any) => React.ReactNode
  }) {
    return (
      <Table>
       {TableHeaderCols}
        <TableBody>
          { data?.length > 0 ? (
            data.map((item) => renderRow(item))
          ): (
            <TableRow>
              <TableCell className="font-semibold text-center text-xl p-4" colSpan={6}>Data not found!</TableCell>
            </TableRow>
          )
          }
        </TableBody>
      </Table>
    )
  }
  