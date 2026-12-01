"use client"

import { Clock, Eye, Gauge, MapPin, RotateCcw, Sparkles, Thermometer, Wind, type LucideIcon } from "lucide-react"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import type { AppSettings } from "@/lib/weather-types"
import { cn } from "@/lib/utils"

interface SettingsSheetProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  settings: AppSettings
  update: <K extends keyof AppSettings>(key: K, value: AppSettings[K]) => void
  reset: () => void
}

function Segmented<T extends string | boolean>({
  value,
  options,
  onChange,
  label,
}: {
  value: T
  options: { value: T; label: string }[]
  onChange: (v: T) => void
  label: string
}) {
  return (
    <div role="radiogroup" aria-label={label} className="flex gap-1 rounded-2xl bg-white/[0.06] p-1">
      {options.map((o) => {
        const selected = o.value === value
        return (
          <button
            key={String(o.value)}
            type="button"
            role="radio"
            aria-checked={selected}
            onClick={() => onChange(o.value)}
            className={cn(
              "flex-1 rounded-xl px-3 py-2 text-sm transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50",
              selected ? "bg-white font-medium text-slate-900 shadow" : "text-white/75 hover:bg-white/10 hover:text-white",
            )}
          >
            {o.label}
          </button>
        )
      })}
    </div>
  )
}

function Field({ icon: Icon, label, children }: { icon: LucideIcon; label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-2">
      <div className="flex items-center gap-2 text-sm text-white/80">
        <Icon className="h-4 w-4 text-white/60" aria-hidden />
        {label}
      </div>
      {children}
    </div>
  )
}

export function SettingsSheet({ open, onOpenChange, settings, update, reset }: SettingsSheetProps) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-full overflow-y-auto border-white/10 bg-slate-950/80 text-white backdrop-blur-2xl sm:max-w-md [&>button]:text-white">
        <SheetHeader className="text-left">
          <SheetTitle className="text-xl text-white">Settings</SheetTitle>
          <SheetDescription className="text-white/60">Changes apply instantly and are saved on this device.</SheetDescription>
        </SheetHeader>

        <div className="mt-8 space-y-6">
          <Field icon={Thermometer} label="Temperature">
            <Segmented
              label="Temperature unit"
              value={settings.tempUnit}
              onChange={(v) => update("tempUnit", v)}
              options={[
                { value: "C", label: "Celsius" },
                { value: "F", label: "Fahrenheit" },
              ]}
            />
          </Field>
          <Field icon={Wind} label="Wind speed">
            <Segmented
              label="Wind speed unit"
              value={settings.windUnit}
              onChange={(v) => update("windUnit", v)}
              options={[
                { value: "kmh", label: "km/h" },
                { value: "mph", label: "mph" },
                { value: "ms", label: "m/s" },
              ]}
            />
          </Field>
          <Field icon={Gauge} label="Pressure">
            <Segmented
              label="Pressure unit"
              value={settings.pressureUnit}
              onChange={(v) => update("pressureUnit", v)}
              options={[
                { value: "mb", label: "hPa" },
                { value: "inHg", label: "inHg" },
                { value: "kPa", label: "kPa" },
              ]}
            />
          </Field>
          <Field icon={Eye} label="Distance & precipitation">
            <Segmented
              label="Distance unit"
              value={settings.distanceUnit}
              onChange={(v) => update("distanceUnit", v)}
              options={[
                { value: "km", label: "Metric (km, mm)" },
                { value: "mi", label: "Imperial (mi, in)" },
              ]}
            />
          </Field>
          <Field icon={Clock} label="Time format">
            <Segmented
              label="Time format"
              value={settings.timeFormat}
              onChange={(v) => update("timeFormat", v)}
              options={[
                { value: "12h", label: "12-hour" },
                { value: "24h", label: "24-hour" },
              ]}
            />
          </Field>
          <Field icon={RotateCcw} label="Auto refresh">
            <Segmented
              label="Auto refresh interval"
              value={settings.autoRefresh}
              onChange={(v) => update("autoRefresh", v)}
              options={[
                { value: "off", label: "Off" },
                { value: "5min", label: "5m" },
                { value: "15min", label: "15m" },
                { value: "30min", label: "30m" },
              ]}
            />
          </Field>
          <Field icon={Sparkles} label="Sky animations">
            <Segmented
              label="Sky animations"
              value={settings.animations}
              onChange={(v) => update("animations", v)}
              options={[
                { value: true, label: "On" },
                { value: false, label: "Off" },
              ]}
            />
          </Field>
          <Field icon={MapPin} label="Default location">
            <input
              type="text"
              value={settings.defaultLocation}
              onChange={(e) => update("defaultLocation", e.target.value)}
              maxLength={100}
              placeholder="e.g. London"
              className="h-11 w-full rounded-2xl border border-white/10 bg-white/[0.06] px-4 text-sm text-white placeholder:text-white/40 outline-none focus-visible:ring-2 focus-visible:ring-white/50"
            />
            <p className="text-xs text-white/50">Shown when SkyScope opens.</p>
          </Field>
        </div>

        <button
          type="button"
          onClick={reset}
          className="mt-10 w-full rounded-2xl border border-white/15 py-2.5 text-sm text-white/80 transition hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50"
        >
          Reset to defaults
        </button>
      </SheetContent>
    </Sheet>
  )
}
