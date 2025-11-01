import React from 'react'
import {
    TableHead,
    TableHeader,
    TableRow,
  } from "@/components/ui/table"
import { HeaderTableCols } from '@/lib/types';

const TableHeaderColumns = ({columns} : {columns: HeaderTableCols[]}) => {
  return (
    <TableHeader>
    <TableRow>
      {
        columns.map((col)=> (
          <TableHead key={col.accessor} className={col.className}>{col.header}</TableHead>
        ))
      }
    </TableRow>
  </TableHeader>
  )
}

export default TableHeaderColumns