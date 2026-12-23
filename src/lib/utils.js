import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs) {
  return twMerge(clsx(inputs))
}

export const BUSINESS_CATEGORIES = [
  { value: 'Restaurants and Hotels', label: 'Restaurants and Hotels' },
  { value: 'Grocery Stores', label: 'Grocery Stores' },
  { value: 'Clothing Shops', label: 'Clothing Shops' },
  { value: 'Electronics Shops', label: 'Electronics Shops' },
  { value: 'Medical Stores', label: 'Medical Stores' },
  { value: 'Educational Institutions', label: 'Educational Institutions' },
  { value: 'Beauty Salons', label: 'Beauty Salons' },
  { value: 'Fitness Centres', label: 'Fitness Centres' },
  { value: 'Automobile Services', label: 'Automobile Services' },
  { value: 'Home Services', label: 'Home Services' },
  { value: 'Other Local Businesses', label: 'Other Local Businesses' },
]

export const CATEGORY_COLORS = {
  'Restaurants and Hotels': { bg: 'bg-orange-100 dark:bg-orange-900/30', text: 'text-orange-700 dark:text-orange-300' },
  'Grocery Stores': { bg: 'bg-emerald-100 dark:bg-emerald-900/30', text: 'text-emerald-700 dark:text-emerald-300' },
  'Clothing Shops': { bg: 'bg-purple-100 dark:bg-purple-900/30', text: 'text-purple-700 dark:text-purple-300' },
  'Electronics Shops': { bg: 'bg-blue-100 dark:bg-blue-900/30', text: 'text-blue-700 dark:text-blue-300' },
  'Medical Stores': { bg: 'bg-rose-100 dark:bg-rose-900/30', text: 'text-rose-700 dark:text-rose-300' },
  'Educational Institutions': { bg: 'bg-indigo-100 dark:bg-indigo-900/30', text: 'text-indigo-700 dark:text-indigo-300' },
  'Beauty Salons': { bg: 'bg-pink-100 dark:bg-pink-900/30', text: 'text-pink-700 dark:text-pink-300' },
  'Fitness Centres': { bg: 'bg-teal-100 dark:bg-teal-900/30', text: 'text-teal-700 dark:text-teal-300' },
  'Automobile Services': { bg: 'bg-cyan-100 dark:bg-cyan-900/30', text: 'text-cyan-700 dark:text-cyan-300' },
  'Home Services': { bg: 'bg-amber-100 dark:bg-amber-900/30', text: 'text-amber-700 dark:text-amber-300' },
  'Other Local Businesses': { bg: 'bg-slate-100 dark:bg-slate-800', text: 'text-slate-700 dark:text-slate-300' },
  other: { bg: 'bg-slate-100 dark:bg-slate-800', text: 'text-slate-700 dark:text-slate-300' },
}

export function formatNumber(num) {
  if (num === null || num === undefined || Number.isNaN(Number(num))) return '0'
  return new Intl.NumberFormat('en-IN').format(Number(num))
}

export function formatCurrency(amount, currency = 'INR') {
  if (amount === null || numIsNull(amount)) return '₹0'
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
  }).format(Number(amount))
}

function numIsNull(val) {
  return val === undefined || Number.isNaN(Number(val))
}

export function formatDate(dateStr) {
  if (!dateStr) return ''
  const d = new Date(dateStr)
  if (Number.isNaN(d.getTime())) return dateStr
  return d.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

export function truncate(str, maxLen = 100) {
  if (!str) return ''
  return str.length > maxLen ? `${str.slice(0, maxLen).trim()}...` : str
}
