"use client";

import React from 'react'
import { jsPDF } from "jspdf";
import { Download } from "lucide-react"
import { DocumentData } from '@/lib/types'


const DownloadPDF = ({item}: {item: DocumentData}) => {
    
  const handleDownloadPDF = (item: DocumentData) => {
    const doc = new jsPDF();
  
    doc.text(`Description: ${item.description}`, 10, 10);
  
    doc.save(`${item.documents.name}.pdf`);
  };

  return (
    <div>
          <Download
            onClick={() => handleDownloadPDF(item)}
            className="hover:bg-slate-200 p-2 cursor-pointer rounded-md transition-all duration-300 ease-in-out"
            size={36}
          />
    </div>
  )
}

export default DownloadPDF