import { MapPin, ExternalLink } from 'lucide-react'

export function BusinessMap({ lat = 12.8886, lng = 74.9182, name, address }) {
  const bbox = `${lng - 0.012},${lat - 0.012},${lng + 0.012},${lat + 0.012}`
  const embedUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat},${lng}`
  const mapsLink = `https://www.openstreetmap.org/?mlat=${lat}&mlon=${lng}#map=16/${lat}/${lng}`

  return (
    <div className="rounded-2xl overflow-hidden border border-slate-200 dark:border-navy-700 bg-white dark:bg-navy-800">
      <div className="h-64 w-full bg-slate-100 dark:bg-navy-900 relative">
        <iframe
          title={`Map for ${name}`}
          src={embedUrl}
          className="w-full h-full border-0"
          loading="lazy"
        />
      </div>
      <div className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-300">
          <MapPin className="w-4 h-4 text-electric-500 flex-shrink-0 mt-0.5" />
          <span>{address}</span>
        </div>
        <a
          href={mapsLink}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-electric-600 dark:text-electric-400 hover:underline flex-shrink-0"
        >
          Open in OpenStreetMap <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>
    </div>
  )
}
