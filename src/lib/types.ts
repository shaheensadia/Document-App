 export type DocumentData = {
    documents: any;
    id: number;
    name: string;
    description: string;
    fields: JSON,
    slug: string;
  };

  export type EntriesData = {
    id: number;
    documentId: number;
    description: string;
    slug: string;
  }
  export type HeaderTableCols = { 
      header: string; 
      accessor: string; 
      className?: string 
  }
