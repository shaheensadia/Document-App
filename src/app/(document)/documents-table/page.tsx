import React from 'react'
import GeneralLayout from '@/widgets/GeneralLayout'
import { TableList } from '@/widgets/Table'
import { prisma } from '@/lib/db'
import { Button } from "@/components/ui/button"
import Link from "next/link";
import {
  TableCell,
  TableRow,
} from "@/components/ui/table"
import { DocumentData } from '@/lib/types'
import { Trash2, Pencil, PlusCircle } from "lucide-react"
import TableHeaderColumns from '@/widgets/Table/TableHeader'
import { PaginationList } from '@/widgets/Table/Pagination';
import { ITEMS_PER_PAGE } from '@/lib/utils'
import DeleteForm from '@/widgets/Modal/DeleteForm'


const DocumentsTable = async ({searchParams}: {searchParams: {[key: string]: string | undefined}}) => {
  const {page, ...queryParams} = searchParams;
  const p = page ? parseInt(page) : 1;
  const data = await prisma.document.findMany({
    select: {
      id: true,
      name: true,
      slug: true,
      description: true,
    },
    take: ITEMS_PER_PAGE,
    skip: ITEMS_PER_PAGE * (p - 1),
  })

  const totalCount = await prisma.document.count();
  const columns = [
    {
      header: "Invoice ID",
      accessor: "id",
      className: "w-[100px]"
    },
    {
      header: "Name",
      accessor: "name",
    },
    {
      header: "Slug",
      accessor: "slug",
    },
    {
      header: "Description",
      accessor: "description",
    },
    {
      header: "Actions",
      accessor: "action",
      className: "text-right"
    },
  ];

  const TableHeaderCols = <TableHeaderColumns columns={columns} />

  const renderRow = (item: DocumentData) => (
    <TableRow key={item.id}>
      <TableCell className="font-medium">{item.id}</TableCell>
      <TableCell>{item.name}</TableCell>
      <TableCell>{item.slug}</TableCell>
      <TableCell>{item.description}</TableCell>
      <TableCell className="text-right">
        <div className="flex justify-end relative">
            <Link href={`document/${item.slug}`}>
            <Pencil
              className="hover:bg-slate-200 p-2 cursor-pointer rounded-md transition-all duration-300 ease-in-out"
              size={36}
              />
            </Link>
        <DeleteForm type="document" item={item.id} />
        </div>
      </TableCell>
    </TableRow>
  );
  return (
    <GeneralLayout>
      <div className="flex justify-between items-center mb-3">
        <h2 className="text-medium">Documents Table </h2>
        <Button asChild>
          <Link href={`document-create`}>
            <PlusCircle className="mr-2 h-4 w-4" />
            Add Item
          </Link>
        </Button>
      </div>
      <TableList TableHeaderCols={TableHeaderCols} renderRow={renderRow} data={data} />
      <PaginationList page={p} count={totalCount} />
    </GeneralLayout>
  )
}

export default DocumentsTable