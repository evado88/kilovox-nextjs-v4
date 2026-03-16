"use client";
import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  AreaChart,
  Area,
  BarChart,
  Bar,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import {
  Activity,
  AlertTriangle,
  Battery,
  Building2,
  CloudSun,
  Factory,
  Gauge,
  Leaf,
  LineChart as LineChartIcon,
  PlugZap,
  Radio,
  ServerCog,
  SlidersHorizontal,
  Sparkles,
  TrendingDown,
  TrendingUp,
  Zap,
} from "lucide-react";
import "./demo.css";

import miningItems from "./data/kilovox_mining_iot_testdata.json";
import iotDeviceItems from "./data/kilovox_raw_iot_data.json";
// ---------- Helpers ----------
const rand = (min, max) => Math.round(min + Math.random() * (max - min));
const nowIso = () => new Date().toISOString();

function k(n) {
  return new Intl.NumberFormat().format(n);
}
function fmtUSD(n) {
  return `$${n.toFixed(1)}`;
}

// ---------- Mock Data ----------
const facilities = [
  { id: "all", name: "All Sites" },
  { id: "plant_a", name: "Plant A – Lusaka" },
  { id: "plant_b", name: "Plant B – Ndola" },
  { id: "hq", name: "HQ – Industrial Park" },
];

const baselineVsActual = Array.from({ length: 30 }).map((_, i) => ({
  day: `D${i + 1}`,
  baseline: 1000 + i * 10 + (i % 7 === 0 ? 60 : 0),
  actual: 980 + i * 10 + (i % 9 === 0 ? 120 : 0) - (i > 18 ? 50 : 0),
}));

const assetFleet = [
  {
    id: "CH-01",
    type: "Chiller",
    site: "Plant A",
    health: 86,
    vib: 2.1,
    temp: 6.4,
    status: "Online",
    rpn: 162,
    failureProb: 0.12,
  },
  {
    id: "CMP-07",
    type: "Air Compressor",
    site: "Plant B",
    health: 71,
    vib: 3.8,
    temp: 58.2,
    status: "Online",
    rpn: 310,
    failureProb: 0.28,
  },
  {
    id: "PMP-12",
    type: "Process Pump",
    site: "Plant A",
    health: 63,
    vib: 4.2,
    temp: 72.1,
    status: "Online",
    rpn: 355,
    failureProb: 0.34,
  },
  {
    id: "HVAC-03",
    type: "AHU",
    site: "HQ",
    health: 92,
    vib: 1.6,
    temp: 22.0,
    status: "Online",
    rpn: 104,
    failureProb: 0.07,
  },
  {
    id: "GEN-02",
    type: "Generator",
    site: "Plant B",
    health: 78,
    vib: 2.9,
    temp: 68.5,
    status: "Standby",
    rpn: 240,
    failureProb: 0.19,
  },
];

const iotDevices = Array.from({ length: 14 }).map((_, i) => ({
  id: `SN-${1000 + i}`,
  kind:
    i % 3 === 0
      ? "Power Meter"
      : i % 3 === 1
      ? "Thermal Scanner"
      : "Vibration Sensor",
  site: facilities[(i % (facilities.length - 1)) + 1].name,
  lastSeen: new Date(Date.now() - rand(10, 600) * 1000).toLocaleTimeString(),
  signal: rand(40, 100),
  battery: rand(20, 100),
  status: rand(0, 10) > 1 ? "Online" : "Offline",
}));

const esgDraft = {
  scope1_tCO2e: 430,
  scope2_tCO2e: 2_480,
  scope3_tCO2e: 7_920,
  energyIntensity: 0.84,
  standard: "GHG Protocol + ISO 14064",
  ready: true,
  lastRun: new Date().toLocaleString(),
};

// rough estimate: credits based on avoided emissions
function calcCredits(reduced_tCO2e) {
  const creditPrice = 9.5; // USD per tCO2e (placeholder)
  return { tCO2e: reduced_tCO2e, valueUSD: reduced_tCO2e * creditPrice };
}

// ---------- Components ----------
const Card = ({ children, className = "" }) => (
  <div
    className={`rounded-2xl shadow-sm border border-slate-200 bg-white p-4 ${className}`}
  >
    {children}
  </div>
);

const KPI = ({ icon: Icon, label, value, delta, good }) => (
  <Card>
    <div className="flex items-center gap-3">
      <div
        className={`p-2 rounded-xl ${good ? "bg-emerald-50" : "bg-amber-50"}`}
      >
        <Icon
          className={good ? "text-emerald-600" : "text-amber-600"}
          size={22}
        />
      </div>
      <div className="flex-1">
        <div className="text-slate-500 text-sm">{label}</div>
        <div className="text-2xl font-semibold tracking-tight force-black">
          {value}
        </div>
      </div>
      {delta !== undefined && (
        <div
          className={`text-sm font-medium ${
            good ? "text-emerald-600" : "text-amber-600"
          } flex items-center gap-1`}
        >
          {good ? <TrendingDown size={16} /> : <TrendingUp size={16} />} {delta}
        </div>
      )}
    </div>
  </Card>
);

const SectionTitle = ({ icon: Icon, title, subtitle }) => (
  <div className="flex items-end justify-between">
    <div className="flex items-center gap-2">
      <Icon size={18} className="text-slate-600" />
      <h3 className="text-lg font-semibold text-slate-800">{title}</h3>
    </div>
    {subtitle && <div className="text-xs text-slate-500">{subtitle}</div>}
  </div>
);

const HeatCell = ({ v }) => (
  <div
    className="h-8 rounded-md"
    style={{
      background: `linear-gradient(90deg, rgba(16,185,129,0.15), rgba(16,185,129,${
        v / 100
      }))`,
    }}
    title={`${v}% healthy`}
  />
);

const Table = ({ columns, rows }) => (
  <div className="overflow-auto">
    <table className="min-w-full text-sm">
      <thead className="text-left text-slate-500">
        <tr>
          {columns.map((c) => (
            <th key={c.key} className="py-2 pr-4 font-medium">
              {c.label}
            </th>
          ))}
        </tr>
      </thead>
      <tbody className="divide-y">
        {rows.map((r, idx) => (
          <tr key={idx} className="hover:bg-slate-50">
            {columns.map((c) => (
              <td key={c.key} className="py-2 pr-4 force-black">
                {c.render ? c.render(r[c.key], r) : r[c.key]}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

export default function Contact() {
  const [actualBaselineKwh, setActualBaselineKwh] = useState([]);

  const [dayIndex, setDayIndex] = useState(0);
  const limit = 30; //miningItems.length;
  const series = [];

  const [site, setSite] = useState("all");
  const [range, setRange] = useState("7d");

  const liveKW = series[series.length - 1]?.kW ?? 0;
  const baselineKW = 1300;
  const wasteKW = Math.max(0, liveKW - baselineKW);
  const savingsPct = ((baselineKW - liveKW) / baselineKW) * 100;

  const credits = useMemo(() => calcCredits(182.6), []); // placeholder monthly avoided tCO2e

  const livePower = () => {
    const diff =
      miningItems[dayIndex].energy_consumed_kwh -
      miningItems[dayIndex].baseline_energy_kwh;
    const change = diff / miningItems[dayIndex].baseline_energy_kwh;

    return (change * 100).toFixed(2);
  };

  const todayPowerChange = () => {
    const diff = todayPower(false) - todayPower(true);
    const change = diff / todayPower(true);

    return (change * 100).toFixed(2);
  };

  const getCurrentDate = () => {
    const date = new Date(miningItems[dayIndex].timestamp);

    return date.toString();
  };

  const getCurrentField = (field) => {
    const value = miningItems[dayIndex][field];

    return value;
  };

  const todayPower = (baseline) => {
    const current = miningItems[dayIndex].timestamp.split(" ");

    const filtered = miningItems.filter((item) => {
      const itemDate = item.timestamp.split(" ");

      if (current[0] == itemDate[0]) {
        return true;
      } else {
        return false;
      }
    });

    const total = filtered.reduce(
      (acc, item) =>
        acc + (baseline ? item.baseline_energy_kwh : item.energy_consumed_kwh),
      0
    );

    return total;
  };

  const getAssets = () => {
    const current = miningItems[dayIndex].timestamp.split(" ");

    const filtered = iotDeviceItems.filter((item) => {
      const deviceDate = item.timestamp.split(" ");

      if (current[0] == deviceDate[0] && deviceDate[1] >= current[1]) {
        return true;
      } else {
        return false;
      }
    });

    return filtered;
  };

  const getSeriesData = () => {
    const current = miningItems[dayIndex].timestamp.split(" ");

    const filtered = miningItems.filter((item) => {
      const itemDate = item.timestamp.split(" ");

      if (current[0] == itemDate[0] && itemDate[1] <= current[1]) {
        return true;
      } else {
        return false;
      }
    });

    const sdata = Array.from(filtered).map((it) => ({
      t: new Date(it.timestamp).toLocaleTimeString(),
      kW: it.energy_consumed_kwh,
    }));

    return sdata;
  };

  const getConsumeBaselineSeries = () => {
    const current = miningItems[dayIndex].timestamp.split(" ");

    const values = miningItems.reduce((acc, item) => {
      const date = item.timestamp.split(" ")[0]; // Extract YYYY-MM-DD

      if (!acc[date]) {
        acc[date] = { kwhb: 0, kwhc: 0 };
      }

      acc[date].kwhb += item.baseline_energy_kwh;
      acc[date].kwhc += item.energy_consumed_kwh;
      return acc;
    }, {});

    //const kwhb = values.map((item)=> {})
    const list = Object.keys(values).map((item) => {
      return { day: item, kwhb: values[item].kwhb, kwhc: values[item].kwhc };
    });

    return list;
  };

  useEffect(() => {
    if (dayIndex < limit - 1) {
      const timer = setTimeout(() => {
        setDayIndex(dayIndex + 1);
      }, 5000); // delay 1 second (change as needed)

      return () => clearTimeout(timer); // cleanup
    }
  }, [dayIndex, limit]);

  const alerts = useMemo(
    () => [
      {
        type: "Anomaly",
        severity: "High",
        msg: "Compressor CMP-07 power draw +22% vs baseline for 18m.",
        time: "2 min ago",
      },
      {
        type: "Maintenance",
        severity: "Med",
        msg: "Pump PMP-12 vibration trending upward; predicted bearing wear in 9 days.",
        time: "14 min ago",
      },
      {
        type: "IoT",
        severity: "Low",
        msg: "Sensor SN-1009 battery level at 18%.",
        time: "23 min ago",
      },
    ],
    []
  );

  return (
    <div className="min-h-screen bg-slate-100 p-5">
      <h2 className="font-semibold text-white force-black">
        Kilovox Minining IoT Test Data Dashboard - {getCurrentField("country")}-{" "}
        {getCurrentField("pilot_stage")} - {getCurrentDate()}
      </h2>
      {/* Top Bar */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <PlugZap size={28} className="text-emerald-600" />
          <div>
            <h1 className="text-2xl font-bold tracking-tight">
              AI Energy Intelligence
            </h1>
            <p className="text-slate-500 text-sm -mt-1">
              Real-time monitoring • ML-driven insights • ESG automation •
              Carbon credits
            </p>
          </div>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-6 gap-4 mb-4">
        <KPI
          icon={Zap}
          label="Live Power"
          value={`${k(miningItems[dayIndex].energy_consumed_kwh)} kW`}
          delta={`${livePower()}% vs base`}
          good={
            miningItems[dayIndex].energy_consumed_kwh <=
            miningItems[dayIndex].baseline_energy_kwh
          }
        />
        <KPI
          icon={TrendingUp}
          label="Today Energy"
          value={`${k(todayPower(false))} kWh`}
          delta={`${k(todayPowerChange())}%`}
          good={todayPower(false) <= todayPower(true)}
        />
        <KPI
          icon={Factory}
          label="Energy Cost"
          value={fmtUSD(miningItems[dayIndex].carbon_credit_price_usd)}
          delta="-4.1%"
          good={true}
        />
        <KPI
          icon={Leaf}
          label="CO₂e Emissions"
          value={`${k(
            miningItems[dayIndex].scope_1_emissions_tCO2e +
              miningItems[dayIndex].scope_2_emissions_tCO2e +
              miningItems[dayIndex].scope_3_emissions_tCO2e
          )} kg`}
          delta="-7.9%"
          good={true}
        />
        <KPI
          icon={Activity}
          label="Anomalies"
          value={3}
          delta="+1"
          good={false}
        />
        <KPI
          icon={Sparkles}
          label="Predicted Savings"
          value={fmtUSD(miningItems[dayIndex].carbon_revenue_usd)}
          delta="+12.4%"
          good={true}
        />
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        {/* Left Column */}
        <div className="xl:col-span-2 space-y-5">
          <Card>
            <SectionTitle
              icon={LineChartIcon}
              title="Real-time Power"
              subtitle={`Site: ${
                facilities.find((f) => f.id === site)?.name
              } • Baseline ${k(todayPower(true))} kW`}
            />
            <div className="h-64 mt-3">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={getSeriesData()}
                  margin={{ top: 10, right: 20, bottom: 0, left: 0 }}
                >
                  <defs>
                    <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
                      <stop
                        offset="5%"
                        stopColor="#10b981"
                        stopOpacity={0.35}
                      />
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="t" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Area
                    type="monotone"
                    dataKey="kW"
                    stroke="#10b981"
                    fillOpacity={1}
                    fill="url(#g1)"
                    name="kW"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </Card>

          <Card>
            <SectionTitle
              icon={Gauge}
              title="Baseline vs Actual & Forecast"
              subtitle="ML forecast shows expected reduction after optimization"
            />
            <div className="h-64 mt-3">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={getConsumeBaselineSeries()}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="day" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="kwhb"
                    stroke="#94a3b8"
                    name="Baseline"
                    dot={false}
                  />
                  <Line
                    type="monotone"
                    dataKey="kwhc"
                    stroke="#10b981"
                    name="Actual"
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </Card>
          <Card>
            <SectionTitle
              icon={Radio}
              title={`IoT Devices ${getCurrentDate()}`}
              subtitle="Meters • Sensors • Scanners • Trackers"
            />
            <div className="mt-3">
              <Table
                columns={[
                  { key: "asset_id", label: "Device" },
                  { key: "sensor_type", label: "Type" },
                  { key: "location_tag", label: "Site" },
                  {
                    key: "status_flag",
                    label: "Status",
                    render: (v) => (
                      <span
                        className={`px-2 py-1 rounded-full text-xs ${
                          v === "ACTIVE"
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-rose-50 text-rose-700"
                        }`}
                      >
                        {v}
                      </span>
                    ),
                  },
                  {
                    key: "signal_strength_dbm",
                    label: "Signal",
                    render: (v) => `${v}%`,
                  },
                  {
                    key: "battery_voltage_v",
                    label: "Battery",
                    render: (v) => `${v}%`,
                  },
                  { key: "timestamp", label: "Last Seen" },
                ]}
                rows={getAssets()}
              />
            </div>
          </Card>
        </div>

        {/* Right Column */}
        <div className="space-y-4">
          <Card>
            <SectionTitle
              icon={AlertTriangle}
              title="Alerts & Anomalies"
              subtitle="Root-cause hints from anomaly detection"
            />
            <div className="mt-3 space-y-3">
              {alerts.map((a, i) => (
                <div
                  key={i}
                  className="flex items-start gap-3 p-3 rounded-xl bg-amber-50 border border-amber-200"
                >
                  <AlertTriangle size={18} className="text-amber-600 mt-0.5" />
                  <div>
                    <div className="text-sm font-medium">
                      {a.type} •{" "}
                      <span className="text-amber-700">{a.severity}</span>
                    </div>
                    <div className="text-sm text-slate-700">{a.msg}</div>
                    <div className="text-xs text-slate-500 mt-0.5">
                      {a.time}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card>
            <SectionTitle
              icon={Leaf}
              title="ESG Automation"
              subtitle={`${esgDraft.standard} • Date ${getCurrentDate()}`}
            />
            <div className="mt-3 grid grid-cols-2 gap-3 text-sm">
              <div className="p-3 rounded-xl bg-slate-50">
                <div className="text-slate-500">Scope 1</div>
                <div className="text-lg font-semibold force-black">
                  {k(miningItems[dayIndex].scope_1_emissions_tCO2e)} tCO₂e
                </div>
              </div>
              <div className="p-3 rounded-xl bg-slate-50">
                <div className="text-slate-500">Scope 2</div>
                <div className="text-lg font-semibold force-black">
                  {k(miningItems[dayIndex].scope_2_emissions_tCO2e)} tCO₂e
                </div>
              </div>
              <div className="p-3 rounded-xl bg-slate-50">
                <div className="text-slate-500">Scope 3</div>
                <div className="text-lg font-semibold force-black">
                  {k(miningItems[dayIndex].scope_2_emissions_tCO2e)} tCO₂e
                </div>
              </div>
              <div className="p-3 rounded-xl bg-slate-50">
                <div className="text-slate-500">Energy Intensity</div>
                <div className="text-lg font-semibold force-black">
                  {esgDraft.energyIntensity} kWh/unit
                </div>
              </div>
            </div>
            <div className="mt-3 flex items-center justify-between">
              <div className="text-sm text-slate-600">
                Export compliance-ready report
              </div>
              <button className="px-3 py-2 rounded-lg bg-slate-900 text-white text-sm">
                Generate PDF
              </button>
            </div>
          </Card>

          <Card>
            <SectionTitle
              icon={CloudSun}
              title="Carbon Credits"
              subtitle="Estimate from avoided emissions"
            />
            <div className="mt-3 grid grid-cols-2 gap-3 text-sm">
              <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200">
                <div className="text-emerald-700">Issuable (est.)</div>
                <div className="text-xl font-semibold">
                  {k(credits.tCO2e)} tCO₂e
                </div>
              </div>
              <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200">
                <div className="text-emerald-700">Value (est.)</div>
                <div className="text-xl font-semibold">
                  {fmtUSD(credits.valueUSD)}
                </div>
              </div>
            </div>
            <div className="h-48 mt-3">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={[
                    { m: "Jan", t: 140 },
                    { m: "Feb", t: 156 },
                    { m: "Mar", t: 162 },
                    { m: "Apr", t: 171 },
                    { m: "May", t: 178 },
                    { m: "Jun", t: 183 },
                  ]}
                >
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="m" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="t" fill="#10b981" name="tCO₂e" />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-3 flex gap-2">
              <button className="px-3 py-2 rounded-lg bg-emerald-600 text-white text-sm">
                Mint Credits
              </button>
              <button className="px-3 py-2 rounded-lg bg-white border text-sm">
                Export Ledger (CSV)
              </button>
            </div>
          </Card>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-6 text-xs text-slate-500 flex items-center gap-2">
        <Building2 size={14} /> Kilovox demostration dashboard using mock data.
        Live data requires connected IoT devices.
      </div>
    </div>
  );
}
