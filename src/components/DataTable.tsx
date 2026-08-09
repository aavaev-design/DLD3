"use client";

import React, { useState, useMemo } from "react";
import { Search, ChevronDown, ChevronUp, Download, Table as TableIcon } from "lucide-react";
import { QuarterDataItem } from "@/data/dldIndexData";
import { Language, TRANSLATIONS } from "@/data/translations";

interface DataTableProps {
  data: QuarterDataItem[];
  title: string;
  onExportCSV: () => void;
  lang?: Language;
}

type SortField = keyof QuarterDataItem;
type SortOrder = "asc" | "desc";

export const DataTable: React.FC<DataTableProps> = ({
  data,
  title,
  onExportCSV,
  lang = "en",
}) => {
  const t = TRANSLATIONS[lang];
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [sortField, setSortField] = useState<SortField>("period");
  const [sortOrder, setSortOrder] = useState<SortOrder>("desc");
  const [currentPage, setCurrentPage] = useState<number>(1);
  const pageSize = 8;

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortOrder("desc");
    }
  };

  const filteredData = useMemo(() => {
    return data.filter(
      (item) =>
        item.period.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.year.toString().includes(searchTerm)
    );
  }, [data, searchTerm]);

  const sortedData = useMemo(() => {
    return [...filteredData].sort((a, b) => {
      const aVal = a[sortField];
      const bVal = b[sortField];

      if (typeof aVal === "string" && typeof bVal === "string") {
        return sortOrder === "asc"
          ? aVal.localeCompare(bVal)
          : bVal.localeCompare(aVal);
      }

      return sortOrder === "asc"
        ? (aVal as number) - (bVal as number)
        : (bVal as number) - (aVal as number);
    });
  }, [filteredData, sortField, sortOrder]);

  const totalPages = Math.ceil(sortedData.length / pageSize) || 1;
  const paginatedData = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return sortedData.slice(start, start + pageSize);
  }, [sortedData, currentPage, pageSize]);

  return (
    <div className="glass-panel p-6 border border-[#287A43]/20 bg-white/95 backdrop-blur-md relative font-mono text-xs shadow-lg rounded-2xl text-[#2D312F]">
      <span className="absolute top-2 left-2 w-2 h-2 border-t border-l border-[#287A43]" />
      <span className="absolute top-2 right-2 w-2 h-2 border-t border-r border-[#5B9D62]" />
      <span className="absolute bottom-2 left-2 w-2 h-2 border-b border-l border-[#287A43]" />
      <span className="absolute bottom-2 right-2 w-2 h-2 border-b border-r border-[#5B9D62]" />

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-3 border-b border-[#2D312F]/10">
        <div className="flex items-center gap-2 text-[#2D312F] uppercase tracking-widest font-bold">
          <TableIcon className="w-4 h-4 text-[#287A43]" />
          <span>{title} &mdash; {t.tableTitle}</span>
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto">
          {/* Search Input */}
          <div className="relative w-full md:w-64">
            <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-[#2D312F]/50" />
            <input
              type="text"
              placeholder={t.searchPlaceholder}
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full bg-white border border-[#287A43]/30 text-[#2D312F] pl-9 pr-3 py-1.5 rounded-lg focus:border-[#287A43] outline-none placeholder:text-[#2D312F]/40 text-xs font-semibold shadow-sm"
            />
          </div>

          <button
            onClick={onExportCSV}
            className="flex items-center gap-1.5 px-3.5 py-1.5 bg-[#287A43] hover:bg-[#5B9D62] text-white font-bold uppercase transition shadow-md whitespace-nowrap cursor-pointer rounded-lg"
          >
            <Download className="w-3.5 h-3.5" />
            <span>CSV</span>
          </button>
        </div>
      </div>

      {/* Dataset Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-[#287A43]/20 text-[#287A43] uppercase text-[10px] tracking-wider bg-[#B8E0BE]/20 font-bold">
              <th
                onClick={() => handleSort("period")}
                className="py-3 px-4 cursor-pointer hover:text-[#2D312F] transition"
              >
                <div className="flex items-center gap-1">
                  <span>PERIOD</span>
                  {sortField === "period" && (sortOrder === "asc" ? <ChevronUp className="w-3 h-3 text-[#287A43]" /> : <ChevronDown className="w-3 h-3 text-[#287A43]" />)}
                </div>
              </th>
              <th
                onClick={() => handleSort("actualIndex")}
                className="py-3 px-4 cursor-pointer hover:text-[#2D312F] transition"
              >
                <div className="flex items-center gap-1">
                  <span>ACTUAL INDEX</span>
                  {sortField === "actualIndex" && (sortOrder === "asc" ? <ChevronUp className="w-3 h-3 text-[#287A43]" /> : <ChevronDown className="w-3 h-3 text-[#287A43]" />)}
                </div>
              </th>
              <th
                onClick={() => handleSort("qoq")}
                className="py-3 px-4 cursor-pointer hover:text-[#5B9D62] transition"
              >
                <div className="flex items-center gap-1 text-[#5B9D62]">
                  <span>QOQ %</span>
                  {sortField === "qoq" && (sortOrder === "asc" ? <ChevronUp className="w-3 h-3 text-[#5B9D62]" /> : <ChevronDown className="w-3 h-3 text-[#5B9D62]" />)}
                </div>
              </th>
              <th
                onClick={() => handleSort("yoy")}
                className="py-3 px-4 cursor-pointer hover:text-[#287A43] transition"
              >
                <div className="flex items-center gap-1 text-[#287A43]">
                  <span>YOY %</span>
                  {sortField === "yoy" && (sortOrder === "asc" ? <ChevronUp className="w-3 h-3 text-[#287A43]" /> : <ChevronDown className="w-3 h-3 text-[#287A43]" />)}
                </div>
              </th>
              <th
                onClick={() => handleSort("salesVolume")}
                className="py-3 px-4 cursor-pointer hover:text-[#2D312F] transition"
              >
                <div className="flex items-center gap-1">
                  <span>SALES VOLUME</span>
                  {sortField === "salesVolume" && (sortOrder === "asc" ? <ChevronUp className="w-3 h-3 text-[#287A43]" /> : <ChevronDown className="w-3 h-3 text-[#287A43]" />)}
                </div>
              </th>
              <th
                onClick={() => handleSort("salesValueBillion")}
                className="py-3 px-4 cursor-pointer hover:text-[#2D312F] transition"
              >
                <div className="flex items-center gap-1">
                  <span>VALUE (AED B)</span>
                  {sortField === "salesValueBillion" && (sortOrder === "asc" ? <ChevronUp className="w-3 h-3 text-[#287A43]" /> : <ChevronDown className="w-3 h-3 text-[#287A43]" />)}
                </div>
              </th>
            </tr>
          </thead>
          <tbody>
            {paginatedData.map((row, idx) => (
              <tr
                key={row.period}
                className={`border-b border-[#2D312F]/10 hover:bg-[#5B9D62]/10 transition ${
                  idx % 2 === 0 ? "bg-transparent" : "bg-[#B8E0BE]/10"
                }`}
              >
                <td className="py-2.5 px-4 font-bold text-[#2D312F]">{row.period}</td>
                <td className="py-2.5 px-4 text-[#2D312F] font-bold">{row.actualIndex.toFixed(1)}</td>
                <td
                  className={`py-2.5 px-4 font-bold ${
                    row.qoq >= 0 ? "text-[#5B9D62]" : "text-[#AE2C33]"
                  }`}
                >
                  {row.qoq >= 0 ? "+" : ""}
                  {row.qoq}%
                </td>
                <td
                  className={`py-2.5 px-4 font-bold ${
                    row.yoy >= 0 ? "text-[#287A43]" : "text-[#AE2C33]"
                  }`}
                >
                  {row.yoy >= 0 ? "+" : ""}
                  {row.yoy}%
                </td>
                <td className="py-2.5 px-4 text-[#2D312F]/80 font-sans">
                  {row.salesVolume.toLocaleString()} units
                </td>
                <td className="py-2.5 px-4 text-[#2D312F] font-bold">
                  AED {row.salesValueBillion}B
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination Footer */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 mt-4 border-t border-[#2D312F]/10 text-[#2D312F]/70 font-sans">
        <div>
          {t.showingRows} {sortedData.length > 0 ? (currentPage - 1) * pageSize + 1 : 0} -{" "}
          {Math.min(currentPage * pageSize, sortedData.length)} {t.ofRows} {sortedData.length}{" "}
          {t.entries}
        </div>

        <div className="flex items-center gap-2 font-mono">
          <button
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
            className="px-3 py-1 bg-white border border-[#287A43]/30 text-[#2D312F] hover:bg-[#B8E0BE]/30 rounded-md disabled:opacity-30 disabled:cursor-not-allowed transition uppercase text-[10px] font-bold shadow-sm"
          >
            Prev
          </button>
          <span className="text-[#2D312F] font-bold px-2">
            {currentPage} / {totalPages}
          </span>
          <button
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
            className="px-3 py-1 bg-white border border-[#287A43]/30 text-[#2D312F] hover:bg-[#B8E0BE]/30 rounded-md disabled:opacity-30 disabled:cursor-not-allowed transition uppercase text-[10px] font-bold shadow-sm"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};
