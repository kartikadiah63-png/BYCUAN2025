"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Separator } from "@/components/ui/separator"
import {
  Leaf,
  TrendingUp,
  Calculator,
  BarChart3,
  Recycle,
  Sprout,
  Menu,
  X,
  ArrowRight,
  CircleDollarSign,
  AlertTriangle,
  TrendingDown,
  DollarSign,
  BarChart2,
  Factory,
  FileText,
  CheckCircle2,
  Coffee,
  Droplet,
  Package,
  Target,
} from "lucide-react"

export default function ByCuanPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  // Calculator state
  const [rawMaterialCost, setRawMaterialCost] = useState("")
  const [laborCost, setLaborCost] = useState("")
  const [overheadCost, setOverheadCost] = useState("")
  const [mainProductSales, setMainProductSales] = useState("")
  const [byProductSales, setByProductSales] = useState("")
  const [additionalProcessingCost, setAdditionalProcessingCost] = useState("")

  const [results, setResults] = useState<{
    totalJointCost: number
    salesValueAtSplitOff: number
    nrvByProduct: number
    allocatedJointCost: number
    byProductValue: number
  } | null>(null)

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
      setMobileMenuOpen(false)
    }
  }

  const calculateNRV = () => {
    const rawMaterial = Number.parseFloat(rawMaterialCost) || 0
    const labor = Number.parseFloat(laborCost) || 0
    const overhead = Number.parseFloat(overheadCost) || 0
    const mainSales = Number.parseFloat(mainProductSales) || 0
    const bySales = Number.parseFloat(byProductSales) || 0
    const additionalCost = Number.parseFloat(additionalProcessingCost) || 0

    // Total Joint Cost
    const totalJointCost = rawMaterial + labor + overhead

    // Sales Value at Split-off for by-product
    const salesValueAtSplitOff = mainSales + bySales

    // NRV for by-product = Sales Value - Additional Processing Cost
    const nrvByProduct = bySales - additionalCost

    // Allocate joint cost based on NRV
    const totalNRV = mainSales + nrvByProduct
    const byProductAllocation = totalNRV > 0 ? (nrvByProduct / totalNRV) * totalJointCost : 0

    setResults({
      totalJointCost,
      salesValueAtSplitOff,
      nrvByProduct,
      allocatedJointCost: byProductAllocation,
      byProductValue: nrvByProduct - byProductAllocation,
    })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-amber-50">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-green-100 shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-green-600 to-amber-500 rounded-lg flex items-center justify-center">
                <Leaf className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-green-700 to-amber-600 bg-clip-text text-transparent">
                BY CUAN
              </span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-6">
              <button
                onClick={() => scrollToSection("beranda")}
                className="text-gray-700 hover:text-green-600 transition-colors"
              >
                Beranda
              </button>
              <button
                onClick={() => scrollToSection("fitur")}
                className="text-gray-700 hover:text-green-600 transition-colors"
              >
                Fitur Utama
              </button>
              <button
                onClick={() => scrollToSection("metodologi")}
                className="text-gray-700 hover:text-green-600 transition-colors"
              >
                Metodologi
              </button>
              <button
                onClick={() => scrollToSection("kalkulator")}
                className="text-gray-700 hover:text-green-600 transition-colors"
              >
                Kalkulator
              </button>
              <button
                onClick={() => scrollToSection("studi-kasus")}
                className="text-gray-700 hover:text-green-600 transition-colors"
              >
                Studi Kasus
              </button>
              <button
                onClick={() => scrollToSection("bantuan")}
                className="text-gray-700 hover:text-green-600 transition-colors"
              >
                Bantuan
              </button>
              <Button className="bg-gradient-to-r from-green-600 to-amber-500 hover:from-green-700 hover:to-amber-600 text-white">
                Mulai Sekarang
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden text-gray-700">
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <div className="md:hidden mt-4 pb-4 flex flex-col gap-3">
              <button
                onClick={() => scrollToSection("beranda")}
                className="text-gray-700 hover:text-green-600 text-left transition-colors"
              >
                Beranda
              </button>
              <button
                onClick={() => scrollToSection("fitur")}
                className="text-gray-700 hover:text-green-600 text-left transition-colors"
              >
                Fitur Utama
              </button>
              <button
                onClick={() => scrollToSection("metodologi")}
                className="text-gray-700 hover:text-green-600 text-left transition-colors"
              >
                Metodologi
              </button>
              <button
                onClick={() => scrollToSection("kalkulator")}
                className="text-gray-700 hover:text-green-600 text-left transition-colors"
              >
                Kalkulator
              </button>
              <button
                onClick={() => scrollToSection("studi-kasus")}
                className="text-gray-700 hover:text-green-600 text-left transition-colors"
              >
                Studi Kasus
              </button>
              <button
                onClick={() => scrollToSection("bantuan")}
                className="text-gray-700 hover:text-green-600 text-left transition-colors"
              >
                Bantuan
              </button>
              <Button className="bg-gradient-to-r from-green-600 to-amber-500 hover:from-green-700 hover:to-amber-600 text-white w-full">
                Mulai Sekarang
              </Button>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section - Beranda */}
      <section id="beranda" className="container mx-auto px-4 py-20 md:py-32">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-block mb-4 px-4 py-2 bg-green-100 text-green-700 rounded-full text-sm font-medium">
              Zero Waste Industry
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 text-balance">
              Ubah Residu Menjadi{" "}
              <span className="bg-gradient-to-r from-green-600 to-amber-500 bg-clip-text text-transparent">
                Nilai Buku
              </span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 text-pretty">
              Platform inovatif untuk UKM menghitung alokasi biaya bersama dan valuasi produk sampingan dengan metode
              Net Realizable Value (NRV).
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                onClick={() => scrollToSection("kalkulator")}
                size="lg"
                className="bg-gradient-to-r from-green-600 to-amber-500 hover:from-green-700 hover:to-amber-600 text-white"
              >
                Coba Kalkulator
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button
                onClick={() => scrollToSection("fitur")}
                size="lg"
                variant="outline"
                className="border-green-600 text-green-700 hover:bg-green-50"
              >
                Pelajari Lebih Lanjut
              </Button>
            </div>
          </div>
          <div className="relative">
            <div className="bg-gradient-to-br from-green-500/10 to-amber-500/10 rounded-3xl p-12 border-2 border-green-200">
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-white rounded-2xl p-6 shadow-lg flex flex-col items-center justify-center">
                  <Factory className="w-16 h-16 text-green-600 mb-3" />
                  <p className="text-sm font-medium text-gray-700 text-center">Smart Production</p>
                </div>
                <div className="bg-white rounded-2xl p-6 shadow-lg flex flex-col items-center justify-center">
                  <Recycle className="w-16 h-16 text-amber-500 mb-3" />
                  <p className="text-sm font-medium text-gray-700 text-center">Zero Waste</p>
                </div>
                <div className="bg-white rounded-2xl p-6 shadow-lg flex flex-col items-center justify-center">
                  <BarChart3 className="w-16 h-16 text-green-600 mb-3" />
                  <p className="text-sm font-medium text-gray-700 text-center">Cost Analysis</p>
                </div>
                <div className="bg-white rounded-2xl p-6 shadow-lg flex flex-col items-center justify-center">
                  <DollarSign className="w-16 h-16 text-amber-500 mb-3" />
                  <p className="text-sm font-medium text-gray-700 text-center">Value Creation</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Problem Statement */}
        <div className="mt-20 bg-white rounded-2xl shadow-lg p-8 md:p-12 border border-green-100">
          <div className="flex items-start gap-4 mb-6">
            <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center flex-shrink-0">
              <AlertTriangle className="w-6 h-6 text-red-600" />
            </div>
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">Masalah Overcosting di UKM</h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                Banyak UKM mengalami overcosting karena tidak memisahkan biaya produk utama dan produk sampingan. Residu
                atau limbah yang sebenarnya memiliki nilai ekonomis diperlakukan sebagai biaya, bukan aset. Hal ini
                mengakibatkan harga pokok produksi (HPP) yang terlalu tinggi, margin keuntungan yang rendah, dan
                keputusan bisnis yang kurang optimal.
              </p>
            </div>
          </div>
          <div className="grid md:grid-cols-3 gap-6 mt-8">
            <div className="bg-red-50 p-6 rounded-xl border-l-4 border-red-500">
              <div className="flex items-center gap-3 mb-2">
                <TrendingDown className="w-5 h-5 text-red-600" />
                <h3 className="font-bold text-red-900">HPP Terlalu Tinggi</h3>
              </div>
              <p className="text-red-700 text-sm">Biaya produk sampingan dibebankan ke produk utama</p>
            </div>
            <div className="bg-red-50 p-6 rounded-xl border-l-4 border-red-500">
              <div className="flex items-center gap-3 mb-2">
                <BarChart2 className="w-5 h-5 text-red-600" />
                <h3 className="font-bold text-red-900">Margin Rendah</h3>
              </div>
              <p className="text-red-700 text-sm">Profitabilitas produk tidak tercermin dengan akurat</p>
            </div>
            <div className="bg-red-50 p-6 rounded-xl border-l-4 border-red-500">
              <div className="flex items-center gap-3 mb-2">
                <Target className="w-5 h-5 text-red-600" />
                <h3 className="font-bold text-red-900">Keputusan Kurang Optimal</h3>
              </div>
              <p className="text-red-700 text-sm">Tidak ada analisis sell or process further</p>
            </div>
          </div>
        </div>
      </section>

      {/* Fitur Utama */}
      <section id="fitur" className="bg-white py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">Fitur Utama</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Solusi lengkap untuk mengelola biaya produksi dan valuasi produk sampingan secara profesional
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Split-Off Detector */}
            <Card className="border-green-200 hover:shadow-xl transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-lg flex items-center justify-center mb-4">
                  <Sprout className="w-6 h-6 text-white" />
                </div>
                <CardTitle className="text-green-900">Split-Off Detector</CardTitle>
                <CardDescription>Deteksi otomatis titik pemisahan produk utama dan produk sampingan</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>Alokasi biaya bersama secara otomatis</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>Identifikasi nilai produk sampingan</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>Pengurangan HPP produk utama</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* Analisis Proses vs Jual */}
            <Card className="border-amber-200 hover:shadow-xl transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-amber-600 rounded-lg flex items-center justify-center mb-4">
                  <TrendingUp className="w-6 h-6 text-white" />
                </div>
                <CardTitle className="text-amber-900">Analisis Proses vs Jual</CardTitle>
                <CardDescription>Tool Sell or Process Further dengan perhitungan incremental profit</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-amber-600 mt-0.5 flex-shrink-0" />
                    <span>Perbandingan keuntungan langsung jual vs proses lanjut</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-amber-600 mt-0.5 flex-shrink-0" />
                    <span>Perhitungan biaya tambahan pengolahan</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-amber-600 mt-0.5 flex-shrink-0" />
                    <span>Rekomendasi keputusan optimal</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* Perhitungan NRV */}
            <Card className="border-green-200 hover:shadow-xl transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-gradient-to-br from-green-600 to-green-700 rounded-lg flex items-center justify-center mb-4">
                  <Calculator className="w-6 h-6 text-white" />
                </div>
                <CardTitle className="text-green-900">Perhitungan NRV</CardTitle>
                <CardDescription>Akuntansi teknis untuk valuasi produk sampingan</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>Metode Net Realizable Value standar akuntansi</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>Pengurangan biaya pemrosesan lebih lanjut</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>Pencatatan nilai buku yang akurat</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* Green Ledger */}
            <Card className="border-green-200 hover:shadow-xl transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-amber-500 rounded-lg flex items-center justify-center mb-4">
                  <CircleDollarSign className="w-6 h-6 text-white" />
                </div>
                <CardTitle className="text-green-900">Green Ledger</CardTitle>
                <CardDescription>Laporan laba rugi dengan pemisahan core profit dan waste profit</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>Pemisahan profitabilitas produk utama dan sampingan</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>Tracking kontribusi zero waste initiative</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>Laporan sustainability impact</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* Visualisasi Interaktif */}
            <Card className="border-amber-200 hover:shadow-xl transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-amber-600 rounded-lg flex items-center justify-center mb-4">
                  <BarChart3 className="w-6 h-6 text-white" />
                </div>
                <CardTitle className="text-amber-900">Visualisasi Interaktif</CardTitle>
                <CardDescription>Diagram alur produksi dari input hingga split-off point</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-amber-600 mt-0.5 flex-shrink-0" />
                    <span>Flow diagram proses produksi</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-amber-600 mt-0.5 flex-shrink-0" />
                    <span>Visualisasi alokasi biaya</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-amber-600 mt-0.5 flex-shrink-0" />
                    <span>Grafik perbandingan produk</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* Zero Waste Impact */}
            <Card className="border-green-200 hover:shadow-xl transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-gradient-to-br from-green-600 to-green-700 rounded-lg flex items-center justify-center mb-4">
                  <Recycle className="w-6 h-6 text-white" />
                </div>
                <CardTitle className="text-green-900">Zero Waste Impact</CardTitle>
                <CardDescription>Dashboard dampak lingkungan dan ekonomi circular</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>Tracking pengurangan limbah</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>Perhitungan carbon footprint reduction</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>Sustainability reporting</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Metodologi */}
      <section id="metodologi" className="py-20 bg-gradient-to-br from-green-50 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">Metodologi</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Metode akuntansi standar untuk alokasi biaya bersama dan valuasi produk sampingan
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Sales Value at Split-Off */}
            <div className="bg-white rounded-2xl shadow-lg p-8 border border-green-100">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                  <Package className="w-5 h-5 text-green-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Sales Value at Split-Off</h3>
              </div>
              <p className="text-gray-600 mb-6">
                Metode alokasi biaya berdasarkan nilai jual produk pada titik pemisahan (split-off point).
              </p>
              <div className="bg-green-50 rounded-xl p-6 border-2 border-green-200">
                <p className="text-sm text-gray-600 mb-3 font-medium">Formula:</p>
                <div className="text-center font-mono text-sm leading-relaxed space-y-4">
                  <div className="bg-white rounded-lg p-4 border border-green-200">
                    <p className="text-gray-700 mb-2">Allocation Ratio =</p>
                    <p className="text-gray-900 font-semibold">Sales Value Product A / Total Sales Value</p>
                  </div>
                  <div className="bg-white rounded-lg p-4 border border-green-200">
                    <p className="text-gray-700 mb-2">Allocated Cost =</p>
                    <p className="text-gray-900 font-semibold">Joint Cost × Allocation Ratio</p>
                  </div>
                </div>
              </div>
              <div className="mt-6 space-y-3">
                <div className="flex items-start gap-2 text-sm text-gray-600">
                  <span className="text-green-600 font-bold mt-0.5">1.</span>
                  <span>Tentukan nilai jual setiap produk pada split-off point</span>
                </div>
                <div className="flex items-start gap-2 text-sm text-gray-600">
                  <span className="text-green-600 font-bold mt-0.5">2.</span>
                  <span>Hitung total nilai jual semua produk</span>
                </div>
                <div className="flex items-start gap-2 text-sm text-gray-600">
                  <span className="text-green-600 font-bold mt-0.5">3.</span>
                  <span>Alokasikan biaya bersama secara proporsional</span>
                </div>
              </div>
            </div>

            {/* Net Realizable Value (NRV) */}
            <div className="bg-white rounded-2xl shadow-lg p-8 border border-amber-100">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center">
                  <Calculator className="w-5 h-5 text-amber-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Net Realizable Value (NRV)</h3>
              </div>
              <p className="text-gray-600 mb-6">
                Metode valuasi produk sampingan dengan mengurangi biaya pemrosesan tambahan dari nilai jual.
              </p>
              <div className="bg-amber-50 rounded-xl p-6 border-2 border-amber-200">
                <p className="text-sm text-gray-600 mb-3 font-medium">Formula:</p>
                <div className="text-center font-mono text-sm leading-relaxed space-y-4">
                  <div className="bg-white rounded-lg p-4 border border-amber-200">
                    <p className="text-gray-700 mb-2">NRV =</p>
                    <p className="text-gray-900 font-semibold">Sales Value - Additional Processing Cost</p>
                  </div>
                  <div className="bg-white rounded-lg p-4 border border-amber-200">
                    <p className="text-gray-700 mb-2">By-Product Value =</p>
                    <p className="text-gray-900 font-semibold">NRV - Allocated Joint Cost</p>
                  </div>
                </div>
              </div>
              <div className="mt-6 space-y-3">
                <div className="flex items-start gap-2 text-sm text-gray-600">
                  <span className="text-amber-600 font-bold mt-0.5">1.</span>
                  <span>Tentukan nilai jual akhir produk sampingan</span>
                </div>
                <div className="flex items-start gap-2 text-sm text-gray-600">
                  <span className="text-amber-600 font-bold mt-0.5">2.</span>
                  <span>Kurangi dengan biaya pemrosesan tambahan</span>
                </div>
                <div className="flex items-start gap-2 text-sm text-gray-600">
                  <span className="text-amber-600 font-bold mt-0.5">3.</span>
                  <span>Catat sebagai pengurang biaya produk utama</span>
                </div>
              </div>
            </div>
          </div>

          {/* Process Flow Visualization */}
          <div className="mt-16 bg-white rounded-2xl shadow-lg p-8 md:p-12 border border-green-100 max-w-5xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">Alur Proses Produksi</h3>
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              {/* Input */}
              <div className="flex flex-col items-center">
                <div className="w-20 h-20 bg-blue-100 rounded-2xl flex items-center justify-center mb-3">
                  <Package className="w-10 h-10 text-blue-600" />
                </div>
                <p className="font-bold text-gray-900 mb-1">Input</p>
                <p className="text-sm text-gray-600 text-center">Bahan Baku + Tenaga Kerja + FOH</p>
              </div>

              <ArrowRight className="w-8 h-8 text-gray-400 transform md:transform-none rotate-90 md:rotate-0" />

              {/* Joint Process */}
              <div className="flex flex-col items-center">
                <div className="w-20 h-20 bg-purple-100 rounded-2xl flex items-center justify-center mb-3">
                  <Factory className="w-10 h-10 text-purple-600" />
                </div>
                <p className="font-bold text-gray-900 mb-1">Proses Bersama</p>
                <p className="text-sm text-gray-600 text-center">Joint Cost Incurred</p>
              </div>

              <ArrowRight className="w-8 h-8 text-gray-400 transform md:transform-none rotate-90 md:rotate-0" />

              {/* Split-Off Point */}
              <div className="flex flex-col items-center">
                <div className="w-20 h-20 bg-orange-100 rounded-2xl flex items-center justify-center mb-3">
                  <Target className="w-10 h-10 text-orange-600" />
                </div>
                <p className="font-bold text-gray-900 mb-1">Split-Off Point</p>
                <p className="text-sm text-gray-600 text-center">Titik Pemisahan Produk</p>
              </div>

              <ArrowRight className="w-8 h-8 text-gray-400 transform md:transform-none rotate-90 md:rotate-0" />

              {/* Output */}
              <div className="flex flex-col items-center">
                <div className="flex gap-2 mb-3">
                  <div className="w-16 h-16 bg-green-100 rounded-xl flex items-center justify-center">
                    <Sprout className="w-8 h-8 text-green-600" />
                  </div>
                  <div className="w-16 h-16 bg-amber-100 rounded-xl flex items-center justify-center">
                    <Recycle className="w-8 h-8 text-amber-600" />
                  </div>
                </div>
                <p className="font-bold text-gray-900 mb-1">Output</p>
                <p className="text-sm text-gray-600 text-center">Main Product + By-Product</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Kalkulator */}
      <section id="kalkulator" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">Kalkulator NRV</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Hitung alokasi biaya bersama dan valuasi produk sampingan dengan mudah
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8">
              {/* Input Section */}
              <div className="bg-gradient-to-br from-green-50 to-white rounded-2xl shadow-lg p-8 border border-green-100">
                <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                  <Calculator className="w-5 h-5 text-green-600" />
                  Input Data
                </h3>

                <div className="space-y-6">
                  <div>
                    <Label htmlFor="rawMaterial" className="text-gray-700 font-medium">
                      Biaya Bahan Baku (Rp)
                    </Label>
                    <Input
                      id="rawMaterial"
                      type="number"
                      placeholder="0"
                      value={rawMaterialCost}
                      onChange={(e) => setRawMaterialCost(e.target.value)}
                      className="mt-2 border-green-200 focus:border-green-500"
                    />
                  </div>

                  <div>
                    <Label htmlFor="labor" className="text-gray-700 font-medium">
                      Biaya Tenaga Kerja (Rp)
                    </Label>
                    <Input
                      id="labor"
                      type="number"
                      placeholder="0"
                      value={laborCost}
                      onChange={(e) => setLaborCost(e.target.value)}
                      className="mt-2 border-green-200 focus:border-green-500"
                    />
                  </div>

                  <div>
                    <Label htmlFor="overhead" className="text-gray-700 font-medium">
                      Factory Overhead / FOH (Rp)
                    </Label>
                    <Input
                      id="overhead"
                      type="number"
                      placeholder="0"
                      value={overheadCost}
                      onChange={(e) => setOverheadCost(e.target.value)}
                      className="mt-2 border-green-200 focus:border-green-500"
                    />
                  </div>

                  <Separator className="my-4" />

                  <div>
                    <Label htmlFor="mainSales" className="text-gray-700 font-medium">
                      Nilai Jual Produk Utama (Rp)
                    </Label>
                    <Input
                      id="mainSales"
                      type="number"
                      placeholder="0"
                      value={mainProductSales}
                      onChange={(e) => setMainProductSales(e.target.value)}
                      className="mt-2 border-green-200 focus:border-green-500"
                    />
                  </div>

                  <div>
                    <Label htmlFor="bySales" className="text-gray-700 font-medium">
                      Nilai Jual Produk Sampingan (Rp)
                    </Label>
                    <Input
                      id="bySales"
                      type="number"
                      placeholder="0"
                      value={byProductSales}
                      onChange={(e) => setByProductSales(e.target.value)}
                      className="mt-2 border-green-200 focus:border-green-500"
                    />
                  </div>

                  <div>
                    <Label htmlFor="additionalCost" className="text-gray-700 font-medium">
                      Biaya Pemrosesan Tambahan (Rp)
                    </Label>
                    <Input
                      id="additionalCost"
                      type="number"
                      placeholder="0"
                      value={additionalProcessingCost}
                      onChange={(e) => setAdditionalProcessingCost(e.target.value)}
                      className="mt-2 border-green-200 focus:border-green-500"
                    />
                  </div>

                  <Button
                    onClick={calculateNRV}
                    className="w-full bg-gradient-to-r from-green-600 to-amber-500 hover:from-green-700 hover:to-amber-600 text-white"
                    size="lg"
                  >
                    Hitung NRV
                  </Button>
                </div>
              </div>

              {/* Results Section */}
              <div className="bg-gradient-to-br from-amber-50 to-white rounded-2xl shadow-lg p-8 border border-amber-100">
                <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                  <FileText className="w-5 h-5 text-amber-600" />
                  Hasil Perhitungan
                </h3>

                {results ? (
                  <div className="space-y-4">
                    <div className="bg-white rounded-xl p-4 border border-gray-200">
                      <p className="text-sm text-gray-600 mb-1">Total Biaya Bersama</p>
                      <p className="text-2xl font-bold text-gray-900">
                        Rp {results.totalJointCost.toLocaleString("id-ID")}
                      </p>
                    </div>

                    <div className="bg-white rounded-xl p-4 border border-gray-200">
                      <p className="text-sm text-gray-600 mb-1">Total Nilai Jual (Split-Off)</p>
                      <p className="text-2xl font-bold text-gray-900">
                        Rp {results.salesValueAtSplitOff.toLocaleString("id-ID")}
                      </p>
                    </div>

                    <div className="bg-green-50 rounded-xl p-4 border border-green-200">
                      <p className="text-sm text-green-700 mb-1 font-medium">NRV Produk Sampingan</p>
                      <p className="text-2xl font-bold text-green-900">
                        Rp {results.nrvByProduct.toLocaleString("id-ID")}
                      </p>
                      <p className="text-xs text-green-600 mt-1">Nilai Jual - Biaya Pemrosesan</p>
                    </div>

                    <div className="bg-amber-50 rounded-xl p-4 border border-amber-200">
                      <p className="text-sm text-amber-700 mb-1 font-medium">Alokasi Biaya Bersama</p>
                      <p className="text-2xl font-bold text-amber-900">
                        Rp {results.allocatedJointCost.toLocaleString("id-ID")}
                      </p>
                      <p className="text-xs text-amber-600 mt-1">Berdasarkan proporsi NRV</p>
                    </div>

                    <div className="bg-gradient-to-r from-green-100 to-amber-100 rounded-xl p-6 border-2 border-green-300">
                      <p className="text-sm text-gray-700 mb-2 font-medium">Nilai Buku Produk Sampingan</p>
                      <p className="text-3xl font-bold text-gray-900">
                        Rp {results.byProductValue.toLocaleString("id-ID")}
                      </p>
                      <p className="text-xs text-gray-600 mt-2">Nilai ini mengurangi HPP produk utama</p>
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center h-full text-center py-12">
                    <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                      <Calculator className="w-8 h-8 text-gray-400" />
                    </div>
                    <p className="text-gray-500">
                      Isi form di sebelah kiri dan klik tombol Hitung NRV untuk melihat hasil perhitungan
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Studi Kasus */}
      <section id="studi-kasus" className="py-20 bg-gradient-to-br from-green-50 to-amber-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">Studi Kasus</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Contoh implementasi BY CUAN pada berbagai industri
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {/* Coconut Case Study */}
            <Card className="border-green-200 shadow-xl">
              <CardHeader className="bg-gradient-to-br from-green-50 to-white">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                    <Droplet className="w-6 h-6 text-green-600" />
                  </div>
                  <CardTitle className="text-2xl text-green-900">Industri Kelapa</CardTitle>
                </div>
                <CardDescription>Pemrosesan kelapa menjadi minyak kelapa dan produk sampingan</CardDescription>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="space-y-6">
                  <div>
                    <h4 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                      <Package className="w-4 h-4 text-green-600" />
                      Produk
                    </h4>
                    <div className="space-y-2">
                      <div className="bg-green-50 rounded-lg p-3 border border-green-200">
                        <p className="font-medium text-green-900">Produk Utama:</p>
                        <p className="text-sm text-green-700">Minyak Kelapa (Virgin Coconut Oil)</p>
                      </div>
                      <div className="bg-amber-50 rounded-lg p-3 border border-amber-200">
                        <p className="font-medium text-amber-900">Produk Sampingan:</p>
                        <p className="text-sm text-amber-700">Tempurung kelapa, sabut kelapa, ampas kelapa</p>
                      </div>
                    </div>
                  </div>

                  <Separator />

                  <div>
                    <h4 className="font-bold text-gray-900 mb-3">Perhitungan Biaya</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600">Biaya Bahan Baku</span>
                        <span className="font-medium text-gray-900">Rp 50,000,000</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600">Biaya Tenaga Kerja</span>
                        <span className="font-medium text-gray-900">Rp 15,000,000</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600">Factory Overhead</span>
                        <span className="font-medium text-gray-900">Rp 10,000,000</span>
                      </div>
                      <Separator className="my-2" />
                      <div className="flex justify-between items-center font-bold">
                        <span className="text-gray-900">Total Biaya Bersama</span>
                        <span className="text-green-700">Rp 75,000,000</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-bold text-gray-900 mb-3">Nilai Jual dan NRV</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600">Minyak Kelapa</span>
                        <span className="font-medium text-gray-900">Rp 100,000,000</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600">Produk Sampingan</span>
                        <span className="font-medium text-gray-900">Rp 12,000,000</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600">Biaya Pemrosesan Tambahan</span>
                        <span className="font-medium text-red-600">(Rp 2,000,000)</span>
                      </div>
                      <Separator className="my-2" />
                      <div className="bg-green-50 rounded-lg p-3 border border-green-200">
                        <div className="flex justify-between items-center font-bold">
                          <span className="text-green-900">NRV Produk Sampingan</span>
                          <span className="text-green-700">Rp 10,000,000</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-green-100 to-amber-100 rounded-xl p-4 border-2 border-green-300">
                    <p className="text-sm text-gray-700 mb-1">Pengurang HPP Minyak Kelapa</p>
                    <p className="text-2xl font-bold text-gray-900">Rp 10,000,000</p>
                    <p className="text-xs text-gray-600 mt-1">Meningkatkan margin keuntungan produk utama</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Coffee Case Study */}
            <Card className="border-amber-200 shadow-xl">
              <CardHeader className="bg-gradient-to-br from-amber-50 to-white">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center">
                    <Coffee className="w-6 h-6 text-amber-600" />
                  </div>
                  <CardTitle className="text-2xl text-amber-900">Industri Kopi</CardTitle>
                </div>
                <CardDescription>Pengolahan biji kopi dari buah kopi segar</CardDescription>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="space-y-6">
                  <div>
                    <h4 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                      <Package className="w-4 h-4 text-amber-600" />
                      Produk
                    </h4>
                    <div className="space-y-2">
                      <div className="bg-amber-50 rounded-lg p-3 border border-amber-200">
                        <p className="font-medium text-amber-900">Produk Utama:</p>
                        <p className="text-sm text-amber-700">Biji Kopi (Green Beans)</p>
                      </div>
                      <div className="bg-green-50 rounded-lg p-3 border border-green-200">
                        <p className="font-medium text-green-900">Produk Sampingan:</p>
                        <p className="text-sm text-green-700">Kulit kopi (cascara), pulp kopi untuk kompos</p>
                      </div>
                    </div>
                  </div>

                  <Separator />

                  <div>
                    <h4 className="font-bold text-gray-900 mb-3">Perhitungan Biaya</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600">Biaya Bahan Baku</span>
                        <span className="font-medium text-gray-900">Rp 80,000,000</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600">Biaya Tenaga Kerja</span>
                        <span className="font-medium text-gray-900">Rp 25,000,000</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600">Factory Overhead</span>
                        <span className="font-medium text-gray-900">Rp 20,000,000</span>
                      </div>
                      <Separator className="my-2" />
                      <div className="flex justify-between items-center font-bold">
                        <span className="text-gray-900">Total Biaya Bersama</span>
                        <span className="text-amber-700">Rp 125,000,000</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-bold text-gray-900 mb-3">Nilai Jual dan NRV</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600">Biji Kopi</span>
                        <span className="font-medium text-gray-900">Rp 180,000,000</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600">Produk Sampingan</span>
                        <span className="font-medium text-gray-900">Rp 18,000,000</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600">Biaya Pemrosesan Tambahan</span>
                        <span className="font-medium text-red-600">(Rp 3,000,000)</span>
                      </div>
                      <Separator className="my-2" />
                      <div className="bg-amber-50 rounded-lg p-3 border border-amber-200">
                        <div className="flex justify-between items-center font-bold">
                          <span className="text-amber-900">NRV Produk Sampingan</span>
                          <span className="text-amber-700">Rp 15,000,000</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-amber-100 to-green-100 rounded-xl p-4 border-2 border-amber-300">
                    <p className="text-sm text-gray-700 mb-1">Pengurang HPP Biji Kopi</p>
                    <p className="text-2xl font-bold text-gray-900">Rp 15,000,000</p>
                    <p className="text-xs text-gray-600 mt-1">Membuat produk lebih kompetitif di pasar</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Key Insights */}
          <div className="mt-12 bg-white rounded-2xl shadow-lg p-8 md:p-12 max-w-4xl mx-auto border border-green-100">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              <CheckCircle2 className="w-6 h-6 text-green-600" />
              Key Insights dari Studi Kasus
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="flex gap-3">
                <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <TrendingUp className="w-4 h-4 text-green-600" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Margin Lebih Baik</h4>
                  <p className="text-sm text-gray-600">
                    Nilai produk sampingan mengurangi HPP produk utama secara signifikan
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Recycle className="w-4 h-4 text-green-600" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Zero Waste</h4>
                  <p className="text-sm text-gray-600">
                    Semua residu memiliki nilai ekonomis dan tercatat dalam pembukuan
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="w-8 h-8 bg-amber-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <DollarSign className="w-4 h-4 text-amber-600" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Revenue Stream Baru</h4>
                  <p className="text-sm text-gray-600">Produk sampingan menjadi sumber pendapatan tambahan</p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="w-8 h-8 bg-amber-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <BarChart2 className="w-4 h-4 text-amber-600" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Keputusan Lebih Baik</h4>
                  <p className="text-sm text-gray-600">Data akurat untuk analisis sell or process further</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bantuan - FAQ & Glossary */}
      <section id="bantuan" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">Bantuan</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              FAQ dan glosarium istilah akuntansi yang sering digunakan
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8 mb-12">
              <div className="bg-gradient-to-br from-green-50 to-white rounded-2xl shadow-lg p-8 border border-green-100">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Frequently Asked Questions</h3>

                <Accordion type="single" collapsible className="space-y-4">
                  <AccordionItem value="faq-1" className="border border-green-200 rounded-lg px-4">
                    <AccordionTrigger className="text-left hover:no-underline">
                      <span className="font-medium text-gray-900">Apa itu Joint Cost Allocation?</span>
                    </AccordionTrigger>
                    <AccordionContent className="text-gray-600">
                      Joint Cost Allocation adalah proses membebankan biaya produksi bersama ke berbagai produk yang
                      dihasilkan dari proses produksi yang sama. Biaya ini dialokasikan secara proporsional berdasarkan
                      metode tertentu seperti sales value atau NRV.
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="faq-2" className="border border-green-200 rounded-lg px-4">
                    <AccordionTrigger className="text-left hover:no-underline">
                      <span className="font-medium text-gray-900">Kapan menggunakan metode NRV?</span>
                    </AccordionTrigger>
                    <AccordionContent className="text-gray-600">
                      Metode NRV digunakan ketika produk sampingan memerlukan pemrosesan lebih lanjut setelah split-off
                      point. NRV mengurangi biaya pemrosesan tambahan dari nilai jual akhir untuk mendapatkan nilai
                      realisasi bersih.
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="faq-3" className="border border-green-200 rounded-lg px-4">
                    <AccordionTrigger className="text-left hover:no-underline">
                      <span className="font-medium text-gray-900">Apa perbedaan produk utama dan sampingan?</span>
                    </AccordionTrigger>
                    <AccordionContent className="text-gray-600">
                      Produk utama (main product) memiliki nilai jual signifikan dan menjadi tujuan utama produksi.
                      Produk sampingan (by-product) memiliki nilai jual relatif kecil dan dihasilkan sebagai efek
                      samping dari pembuatan produk utama.
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="faq-4" className="border border-green-200 rounded-lg px-4">
                    <AccordionTrigger className="text-left hover:no-underline">
                      <span className="font-medium text-gray-900">Bagaimana BY CUAN membantu UKM?</span>
                    </AccordionTrigger>
                    <AccordionContent className="text-gray-600">
                      BY CUAN membantu UKM menghitung HPP yang lebih akurat dengan memisahkan nilai produk sampingan,
                      sehingga margin keuntungan menjadi lebih tinggi dan keputusan bisnis lebih optimal. Platform ini
                      juga mendukung pencapaian Zero Waste Industry.
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="faq-5" className="border border-green-200 rounded-lg px-4">
                    <AccordionTrigger className="text-left hover:no-underline">
                      <span className="font-medium text-gray-900">Apa itu Split-Off Point?</span>
                    </AccordionTrigger>
                    <AccordionContent className="text-gray-600">
                      Split-Off Point adalah titik dalam proses produksi di mana produk utama dan produk sampingan
                      terpisah dan dapat diidentifikasi sebagai produk individual. Setelah titik ini, masing-masing
                      produk dapat dijual atau diproses lebih lanjut.
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </div>

              <div className="bg-gradient-to-br from-amber-50 to-white rounded-2xl shadow-lg p-8 border border-amber-100">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Glosarium Istilah</h3>

                <div className="space-y-4">
                  <div className="border-l-4 border-amber-400 pl-4 py-2">
                    <h4 className="font-bold text-gray-900 mb-1">HPP (Harga Pokok Produksi)</h4>
                    <p className="text-sm text-gray-600">
                      Total biaya yang dikeluarkan untuk memproduksi barang, termasuk bahan baku, tenaga kerja, dan
                      overhead pabrik.
                    </p>
                  </div>

                  <div className="border-l-4 border-amber-400 pl-4 py-2">
                    <h4 className="font-bold text-gray-900 mb-1">NRV (Net Realizable Value)</h4>
                    <p className="text-sm text-gray-600">
                      Nilai realisasi bersih, yaitu perkiraan harga jual dikurangi biaya yang diperlukan untuk
                      menyelesaikan dan menjual produk.
                    </p>
                  </div>

                  <div className="border-l-4 border-amber-400 pl-4 py-2">
                    <h4 className="font-bold text-gray-900 mb-1">FOH (Factory Overhead)</h4>
                    <p className="text-sm text-gray-600">
                      Biaya produksi tidak langsung seperti listrik, air, depresiasi mesin, dan biaya pemeliharaan
                      pabrik.
                    </p>
                  </div>

                  <div className="border-l-4 border-amber-400 pl-4 py-2">
                    <h4 className="font-bold text-gray-900 mb-1">Joint Cost</h4>
                    <p className="text-sm text-gray-600">
                      Biaya produksi yang timbul dari proses menghasilkan dua atau lebih produk secara bersamaan hingga
                      split-off point.
                    </p>
                  </div>

                  <div className="border-l-4 border-amber-400 pl-4 py-2">
                    <h4 className="font-bold text-gray-900 mb-1">By-Product</h4>
                    <p className="text-sm text-gray-600">
                      Produk sampingan yang dihasilkan secara insidental dalam proses pembuatan produk utama dan
                      memiliki nilai jual relatif kecil.
                    </p>
                  </div>

                  <div className="border-l-4 border-amber-400 pl-4 py-2">
                    <h4 className="font-bold text-gray-900 mb-1">Sell or Process Further</h4>
                    <p className="text-sm text-gray-600">
                      Analisis keputusan apakah produk sebaiknya dijual pada split-off point atau diproses lebih lanjut
                      untuk meningkatkan nilai jual.
                    </p>
                  </div>

                  <div className="border-l-4 border-amber-400 pl-4 py-2">
                    <h4 className="font-bold text-gray-900 mb-1">Green Ledger</h4>
                    <p className="text-sm text-gray-600">
                      Laporan keuangan yang memisahkan profitabilitas dari produk utama dan produk sampingan untuk
                      melacak kontribusi sustainability.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-br from-gray-900 to-gray-800 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-green-600 to-amber-500 rounded-lg flex items-center justify-center">
                  <Leaf className="w-6 h-6 text-white" />
                </div>
                <span className="text-xl font-bold">BY CUAN</span>
              </div>
              <p className="text-gray-400 text-sm">
                Platform inovatif untuk UKM menghitung alokasi biaya bersama dan capai Zero Waste Industry.
              </p>
            </div>

            <div>
              <h4 className="font-bold mb-4">Navigasi</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>
                  <button onClick={() => scrollToSection("beranda")} className="hover:text-green-400 transition-colors">
                    Beranda
                  </button>
                </li>
                <li>
                  <button onClick={() => scrollToSection("fitur")} className="hover:text-green-400 transition-colors">
                    Fitur Utama
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => scrollToSection("metodologi")}
                    className="hover:text-green-400 transition-colors"
                  >
                    Metodologi
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => scrollToSection("kalkulator")}
                    className="hover:text-green-400 transition-colors"
                  >
                    Kalkulator
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4">Sumber Daya</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>
                  <button
                    onClick={() => scrollToSection("studi-kasus")}
                    className="hover:text-green-400 transition-colors"
                  >
                    Studi Kasus
                  </button>
                </li>
                <li>
                  <button onClick={() => scrollToSection("bantuan")} className="hover:text-green-400 transition-colors">
                    FAQ
                  </button>
                </li>
                <li>
                  <button onClick={() => scrollToSection("bantuan")} className="hover:text-green-400 transition-colors">
                    Glosarium
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4">Kontak</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>Email: info@bycuan.id</li>
                <li>Telepon: +62 xxx xxxx xxxx</li>
                <li>Alamat: Jakarta, Indonesia</li>
              </ul>
            </div>
          </div>

          <Separator className="my-8 bg-gray-700" />

          <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
            <p>&copy; 2025 BY CUAN. All rights reserved.</p>
            <p className="mt-4 md:mt-0">Built with sustainability in mind for SME success</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
