"use client";

import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { ITEMS_PER_PAGE } from "@/lib/utils";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect } from "react";

export function PaginationList({ page, count }: { page: number; count: number }) {
  const router = useRouter();
  const totalPages = Math.ceil(count / ITEMS_PER_PAGE);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const currentPage = params.get("page");
    if (currentPage === "0") {
      params.set("page", "1");
      router.replace(`${window.location.pathname}?${params}`);
    }
  }, [router]);

  const changePage = (newPage: number) => {
    const params = new URLSearchParams(window.location.search);
    params.set("page", newPage.toString());
    router.push(`${window.location.pathname}?${params}`);
  };

  const hasPrev = page > 1;
  const hasNext = page < totalPages;

  return (
    <Pagination className="mt-5">
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious onClick={() => changePage(page - 1)} disabled={!hasPrev} />
        </PaginationItem>

        {Array.from({ length: totalPages }).map((_, index) => (
          <PaginationItem key={index}>
            <PaginationLink
             isActive={page === index + 1 ? true : false}
              onClick={() => changePage(index + 1)}
            >
              {index + 1}
            </PaginationLink>
          </PaginationItem>
        ))}

        {totalPages > 5 && (
          <PaginationItem>
            <PaginationEllipsis />
          </PaginationItem>
        )}

        <PaginationItem>
          <PaginationNext onClick={() => changePage(page + 1)} disabled={!hasNext} />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}
