import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

type NavKey = "machines" | "enterprises" | "admin" | "logs" | "summary" | "price";

type TabKey = "card" | "to" | "tr" | "report" | "costs";

type PlanKey =
  | "Наработка перфоратора"
  | "Наработка буровиков"
  | "Наработка дизеля"
  | "Наработка машиночас"
  | "Наработка мото/час";

type FactKey = "Перфоратор" | "Буровик" | "Дизель" | "Машиночас" | "Мото/час";

function NavItem({
  active,
  title,
  onClick,
}: {
  active: boolean;
  title: string;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={
        "w-full text-left px-3 py-2 rounded-lg text-sm transition " +
        (active
          ? "bg-white/15 text-white"
          : "text-white/90 hover:bg-white/10")
      }
    >
      {title}
    </button>
  );
}

function KVTable({ rows }: { rows: Array<{ k: string; v: string }> }) {
  return (
    <div className="border rounded-xl overflow-hidden max-w-full">
      <Table>
        <TableBody>
          {rows.map((r) => (
            <TableRow key={r.k}>
              <TableCell className="w-[240px] text-muted-foreground">
                {r.k}
              </TableCell>
              <TableCell className="font-medium">{r.v}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}

function parseNum(s: string): number | null {
  const t = s.trim();
  if (!t) return null;
  const v = Number(t.replace(",", "."));
  return Number.isFinite(v) ? v : null;
}

function fmt(v: number | null, digits = 4) {
  if (v === null) return "-";
  const p = Math.pow(10, digits);
  return String(Math.round(v * p) / p);
}

function TabButton({
  active,
  title,
  onClick,
}: {
  active: boolean;
  title: string;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={
        "px-3 py-2 text-sm rounded-lg border transition " +
        (active ? "bg-muted" : "hover:bg-muted/60")
      }
    >
      {title}
    </button>
  );
}

type TreeNodeT = { id: string; title: string; children?: TreeNodeT[] };

function EnterpriseTreeView({
  nodes,
  onSelect,
}: {
  nodes: TreeNodeT[];
  onSelect?: (id: string) => void;
}) {
  const [open, setOpen] = useState<Record<string, boolean>>(() => {
    const o: Record<string, boolean> = {};
    for (const n of nodes) o[n.id] = true;
    return o;
  });

  const Row = ({ node, depth }: { node: TreeNodeT; depth: number }) => {
    const has = !!node.children?.length;
    const isOpen = !!open[node.id];
    return (
      <div>
        <button
          onClick={() => {
            if (has) setOpen((p) => ({ ...p, [node.id]: !p[node.id] }));
            onSelect?.(node.id);
          }}
          className="w-full flex items-center gap-2 py-1.5 text-sm hover:bg-muted/60 rounded-md px-2"
          style={{ paddingLeft: 8 + depth * 18 }}
        >
          <span className="w-[14px] text-muted-foreground">
            {has ? (isOpen ? "▾" : "▸") : ""}
          </span>
          <span className="text-left">{node.title}</span>
        </button>
        {has && isOpen && (
          <div>
            {node.children!.map((c) => (
              <Row key={c.id} node={c} depth={depth + 1} />
            ))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="border rounded-xl overflow-hidden">
      <div className="max-h-[520px] overflow-auto">
        <div className="p-2">
          {nodes.map((n) => (
            <Row key={n.id} node={n} depth={0} />
          ))}
        </div>
      </div>
    </div>
  );
}

function ScheduleTO() {
  const [month, setMonth] = useState(() => new Date(2026, 1, 1)); // Feb 2026
  const [periodType, setPeriodType] = useState("ДВС");
  const [editOpen, setEditOpen] = useState(false);
  const [editTarget, setEditTarget] = useState<{ rowId: number; day: number } | null>(null);

  const monthLabel = useMemo(() => {
    const m = month.toLocaleString("ru-RU", { month: "long" });
    const cap = m.charAt(0).toUpperCase() + m.slice(1);
    return `${cap} ${month.getFullYear()} год`;
  }, [month]);

  const daysInMonth = useMemo(() => {
    const y = month.getFullYear();
    const m = month.getMonth();
    return new Date(y, m + 1, 0).getDate();
  }, [month]);

  const rows = useMemo(
    () => [
      { id: 1, code: "OG110000", desc: "разборка и кн 01-092-1" },
      { id: 2, code: "OG110000", desc: "коробка" },
      { id: 3, code: "OG110000", desc: "колеса" },
      { id: 4, code: "OG110000", desc: "воздух" },
      { id: 5, code: "OG110000", desc: "смазка" },
      { id: 6, code: "OG110000", desc: "узел ТО-3" },
      { id: 7, code: "OG110000", desc: "смазка ТО-3" },
      { id: 8, code: "OG110000", desc: "свеча" },
      { id: 9, code: "OG110000", desc: "цепи" },
      { id: 10, code: "OG110000", desc: "масло" },
      { id: 11, code: "OG110000", desc: "узел" },
      { id: 12, code: "OG110000", desc: "ротор" },
      { id: 13, code: "OG110000", desc: "разборка ТО-3" },
      { id: 14, code: "OG110000", desc: "смена" },
      { id: 15, code: "OG110000", desc: "цепа" },
    ],
    []
  );

  const [cells, setCells] = useState<Record<string, string>>({
    "1:7": "ТО-2",
    "3:3": "ТО-2",
    "4:10": "ТО-2",
    "4:24": "ТО-2",
    "5:15": "ТО-2",
    "6:5": "ТО-2",
    "6:19": "ТО-2",
    "8:10": "ТО-2",
    "9:28": "ТО-2",
    "10:6": "ТО-2",
    "11:26": "ТО-2",
    "12:8": "ТО-2",
    "13:21": "ТО-2",
    "15:23": "ТО-2",
  });

  const toTypes = ["ТО-1", "ТО-2", "ТО-3", "ТО-4", "ТО-5", "ТО-6", "ТО-7"];

  function openCell(rowId: number, day: number) {
    setEditTarget({ rowId, day });
    setEditOpen(true);
  }

  const title = useMemo(
    () => `График ТО и Р • PGR-2024-XL • ${periodType} • На ${month.getFullYear()} год`,
    [month, periodType]
  );

  return (
    <div className="grid gap-4">
      <div>
        <div className="text-xl font-semibold">График ТО</div>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            onClick={() => setMonth((d) => new Date(d.getFullYear(), d.getMonth() - 1, 1))}
          >
            ‹
          </Button>
          <div className="text-base font-medium">{monthLabel}</div>
          <Button
            variant="ghost"
            onClick={() => setMonth((d) => new Date(d.getFullYear(), d.getMonth() + 1, 1))}
          >
            ›
          </Button>
        </div>

        <div className="flex items-center gap-3">
          <div className="text-sm text-muted-foreground">Тип периода:</div>
          <Select value={periodType} onValueChange={setPeriodType}>
            <SelectTrigger className="w-[100px]">
              <SelectValue placeholder="Тип" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="ДВС">ДВС</SelectItem>
              <SelectItem value="ГПМ">ГПМ</SelectItem>
              <SelectItem value="ЭЛ">ЭЛ</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="border rounded-xl overflow-hidden">
        <div className="bg-yellow-300 text-center font-medium py-3">{title}</div>
        <div className="overflow-auto text-xs">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[36px]">#</TableHead>
                <TableHead className="w-[100px]">Код</TableHead>
                <TableHead className="min-w-[200px]">Описание работы</TableHead>
                {Array.from({ length: daysInMonth }, (_, i) => i + 1).map((d) => (
                  <TableHead key={d} className="text-center w-[32px] border-r border-gray-300">{d}</TableHead>
                ))}
                <TableHead className="text-center w-[70px]">Итого</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.map((r) => {
                const total = Array.from({ length: daysInMonth }, (_, i) => i + 1).reduce(
                  (a, day) => a + (cells[`${r.id}:${day}`] ? 1 : 0),
                  0
                );
                return (
                  <TableRow key={r.id}>
                    <TableCell className="text-center">{r.id}</TableCell>
                    <TableCell className="bg-yellow-50">{r.code}</TableCell>
                    <TableCell>{r.desc}</TableCell>
                    {Array.from({ length: daysInMonth }, (_, i) => i + 1).map((day) => {
                      const v = cells[`${r.id}:${day}`];
                      return (
                        <TableCell
                          key={day}
                          className="text-center cursor-pointer hover:bg-muted/50 border-r border-gray-300"
                          onClick={() => openCell(r.id, day)}
                        >
                          {v ?? ""}
                        </TableCell>
                      );
                    })}
                    <TableCell className="text-center tabular-nums">{total || ""}</TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>
      </div>

      <Dialog open={editOpen} onOpenChange={setEditOpen}>
        <DialogContent className="max-w-[520px]">
          <DialogHeader>
            <DialogTitle>Тип ТО</DialogTitle>
            <DialogDescription>
              Выберите значение для ячейки.
            </DialogDescription>
          </DialogHeader>

          <div className="grid gap-2">
            {toTypes.map((t) => (
              <button
                key={t}
                className={
                  "w-full text-left px-3 py-2 rounded-lg border hover:bg-muted/60 transition"
                }
                onClick={() => {
                  if (!editTarget) return;
                  const key = `${editTarget.rowId}:${editTarget.day}`;
                  setCells((p) => ({ ...p, [key]: t }));
                  setEditOpen(false);
                }}
              >
                {t}
              </button>
            ))}
            <button
              className="w-full text-left px-3 py-2 rounded-lg border hover:bg-muted/60 transition"
              onClick={() => {
                if (!editTarget) return;
                const key = `${editTarget.rowId}:${editTarget.day}`;
                setCells((p) => {
                  const n = { ...p };
                  delete n[key];
                  return n;
                });
                setEditOpen(false);
              }}
            >
              Очистить
            </button>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setEditOpen(false)}>
              Закрыть
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function CostsMatrix() {
  const months = ["Янв","Фев","Мар","Апр","Май","Июн","Июл","Авг","Сен","Окт","Ноя","Дек"];

  const items = [
    "ТО",
    "ТР",
    "Аварийный ремонт",
    "Металл и электроды",
    "РВД",
    "Ремонт радиаторов",
    "КР-Полная замена действующего узла",
    "Евротехсервис переменная часть",
  ];

  const priceList = useMemo(
    () => [
      { id: "tmc-001", name: "Фильтр масляный", unit: "шт", price: 12500 },
      { id: "tmc-002", name: "Масло гидравлическое", unit: "л", price: 1800 },
      { id: "tmc-003", name: "Электроды 3.2", unit: "кг", price: 2600 },
      { id: "tmc-004", name: "РВД 1/2\"", unit: "шт", price: 9500 },
      { id: "tmc-005", name: "Радиатор (ремкомплект)", unit: "компл", price: 78000 },
    ],
    []
  );

  type Entry = {
    id: string;
    item: string;
    monthIdx: number;
    tmcId: string;
    tmcName: string;
    unit: string;
    qty: number;
    unitPrice: number;
  };

  const [entries, setEntries] = useState<Entry[]>(() => [
    {
      id: "e1",
      item: "ТО",
      monthIdx: 1,
      tmcId: "tmc-001",
      tmcName: "Фильтр масляный",
      unit: "шт",
      qty: 2,
      unitPrice: 12500,
    },
    {
      id: "e2",
      item: "Металл и электроды",
      monthIdx: 0,
      tmcId: "tmc-003",
      tmcName: "Электроды 3.2",
      unit: "кг",
      qty: 5.5,
      unitPrice: 2600,
    },
  ]);

  const matrix = useMemo(() => {
    const m: Record<string, number> = {};
    for (const e of entries) {
      const k = `${e.item}:${e.monthIdx}`;
      m[k] = (m[k] ?? 0) + e.qty * e.unitPrice;
    }
    return m;
  }, [entries]);

  const [panelOpen, setPanelOpen] = useState(false);
  const [selectedEntryIds, setSelectedEntryIds] = useState<Record<string, boolean>>({});
  const [panelItem, setPanelItem] = useState<string | null>(null);
  const [panelMonthIdx, setPanelMonthIdx] = useState<number>(0);
  const [panelTmcId, setPanelTmcId] = useState<string>(priceList[0]?.id ?? "");
  const [panelQty, setPanelQty] = useState<string>("");

  const selectedTmc = useMemo(
    () => priceList.find((p) => p.id === panelTmcId) ?? priceList[0],
    [panelTmcId, priceList]
  );

  const qtyNum = useMemo(() => parseNum(panelQty) ?? 0, [panelQty]);
  const lineTotal = useMemo(() => {
    const up = selectedTmc?.price ?? 0;
    return qtyNum * up;
  }, [qtyNum, selectedTmc]);

  function openTmcPanel(item: string) {
    setPanelItem(item);
    setPanelMonthIdx(0);
    setPanelTmcId(priceList[0]?.id ?? "");
    setPanelQty("");
    setPanelOpen(true);
  }

  function saveEntry() {
    if (!panelItem || !selectedTmc) return;
    const q = parseNum(panelQty);
    if (q === null || q <= 0) return;

    const newEntry: Entry = {
      id: `e_${Date.now()}`,
      item: panelItem,
      monthIdx: panelMonthIdx,
      tmcId: selectedTmc.id,
      tmcName: selectedTmc.name,
      unit: selectedTmc.unit,
      qty: q,
      unitPrice: selectedTmc.price,
    };

    setEntries((p) => [newEntry, ...p]);
    setPanelOpen(false);
  }

  const panelEntries = useMemo(() => {
    if (!panelItem) return [] as Entry[];
    return entries.filter((e) => e.item === panelItem && e.monthIdx === panelMonthIdx);
  }, [entries, panelItem, panelMonthIdx]);

  const allSelected = useMemo(() => {
    if (panelEntries.length === 0) return false;
    return panelEntries.every((e) => !!selectedEntryIds[e.id]);
  }, [panelEntries, selectedEntryIds]);

  function toggleSelectAll(v: boolean) {
    setSelectedEntryIds((p) => {
      const n = { ...p };
      for (const e of panelEntries) n[e.id] = v;
      return n;
    });
  }

  function toggleSelectOne(id: string, v: boolean) {
    setSelectedEntryIds((p) => ({ ...p, [id]: v }));
  }

  function deleteSelected() {
    const ids = new Set(Object.entries(selectedEntryIds).filter(([_, v]) => v).map(([k]) => k));
    if (ids.size === 0) return;
    setEntries((p) => p.filter((e) => !ids.has(e.id)));
    setSelectedEntryIds((p) => {
      const n: Record<string, boolean> = { ...p };
      for (const id of ids) delete n[id];
      return n;
    });
  }

  return (
    <div className="grid gap-4">
      <div className="text-xl font-semibold">Затраты</div>

      <div className="border rounded-xl overflow-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="min-w-[280px]">Статья затрат</TableHead>
              {months.map((m) => (
                <TableHead key={m} className="text-center">{m}</TableHead>
              ))}
              <TableHead className="text-center w-[120px]">Действия</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {items.map((item) => (
              <TableRow key={item}>
                <TableCell className="font-medium">{item}</TableCell>
                {months.map((_, mi) => (
                  <TableCell key={mi} className="text-center tabular-nums">
                    {matrix[`${item}:${mi}`] ? fmt(matrix[`${item}:${mi}`], 2) : ""}
                  </TableCell>
                ))}
                <TableCell className="text-center">
                  <Button variant="outline" size="sm" onClick={() => openTmcPanel(item)}>
                    Посмотреть расходы
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {panelOpen && (
        <div className="fixed inset-0 z-50">
          <div className="absolute inset-0 bg-black/30" onClick={() => setPanelOpen(false)} />
          <div className="absolute right-0 top-0 h-full w-[520px] bg-background shadow-2xl border-l p-5 overflow-auto">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-sm text-muted-foreground">Действие</div>
                <div className="text-lg font-semibold">Расходы ТМЦ</div>
                <div className="text-sm text-muted-foreground mt-1">
                  {panelItem ?? ""}
                </div>
              </div>
              <Button variant="ghost" onClick={() => setPanelOpen(false)}>
                ✕
              </Button>
            </div>

            <div className="grid gap-4 mt-5">
              <div className="grid gap-2">
                <div className="text-sm font-medium">Месяц</div>
                <Select value={String(panelMonthIdx)} onValueChange={(v) => setPanelMonthIdx(Number(v))}>
                  <SelectTrigger>
                    <SelectValue placeholder="Месяц" />
                  </SelectTrigger>
                  <SelectContent>
                    {months.map((m, idx) => (
                      <SelectItem key={m} value={String(idx)}>
                        {m}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="grid gap-2">
                <div className="text-sm font-medium">ТМЦ (из ценника)</div>
                <Select value={panelTmcId} onValueChange={setPanelTmcId}>
                  <SelectTrigger>
                    <SelectValue placeholder="Выберите ТМЦ" />
                  </SelectTrigger>
                  <SelectContent>
                    {priceList.map((p) => (
                      <SelectItem key={p.id} value={p.id}>
                        {p.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="grid gap-2">
                  <div className="text-sm font-medium">Количество</div>
                  <Input value={panelQty} onChange={(e) => setPanelQty(e.target.value)} placeholder="0" />
                </div>
                <div className="grid gap-2">
                  <div className="text-sm font-medium">Цена за штуку</div>
                  <Input value={selectedTmc ? fmt(selectedTmc.price, 2) : ""} disabled />
                </div>
              </div>

              <div className="border rounded-xl p-3 flex items-center justify-between">
                <div className="text-sm text-muted-foreground">Сумма (qty × price)</div>
                <div className="font-semibold tabular-nums">{fmt(lineTotal, 2)}</div>
              </div>

              <div className="flex gap-2">
                <Button onClick={saveEntry} disabled={!panelItem || (parseNum(panelQty) ?? 0) <= 0}>
                  Добавить
                </Button>
                <Button variant="outline" onClick={() => setPanelOpen(false)}>
                  Закрыть
                </Button>
              </div>

              <div className="mt-2">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <div className="text-sm font-medium">Записи за выбранный месяц</div>
                  <Button variant="outline" size="sm" onClick={deleteSelected}>
                    Удалить выбранные
                  </Button>
                </div>
                <div className="border rounded-xl overflow-hidden">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="w-[40px] text-center">
                          <input
                            type="checkbox"
                            checked={allSelected}
                            onChange={(e) => toggleSelectAll(e.target.checked)}
                          />
                        </TableHead>
                        <TableHead>ТМЦ</TableHead>
                        <TableHead className="text-right">Кол-во</TableHead>
                        <TableHead className="text-right">Цена</TableHead>
                        <TableHead className="text-right">Сумма</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {panelEntries.length === 0 && (
                        <TableRow>
                          <TableCell colSpan={4} className="text-sm text-muted-foreground">
                            Нет записей.
                          </TableCell>
                        </TableRow>
                      )}
                      {panelEntries.map((e) => (
                        <TableRow key={e.id}>
                          <TableCell className="text-center">
                            <input
                              type="checkbox"
                              checked={!!selectedEntryIds[e.id]}
                              onChange={(ev) => toggleSelectOne(e.id, ev.target.checked)}
                            />
                          </TableCell>
                          <TableCell>{e.tmcName}</TableCell>
                          <TableCell className="text-right tabular-nums">{fmt(e.qty, 2)} {e.unit}</TableCell>
                          <TableCell className="text-right tabular-nums">{fmt(e.unitPrice, 2)}</TableCell>
                          <TableCell className="text-right tabular-nums">{fmt(e.qty * e.unitPrice, 2)}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function Prototype() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const [nav, setNav] = useState<NavKey>("machines");
  const [tab, setTab] = useState<TabKey>("card");
  const [year, setYear] = useState("2024");
  const [q, setQ] = useState("");

  const [planEditOpen, setPlanEditOpen] = useState(false);
  const [factEditOpen, setFactEditOpen] = useState(false);

  const months = [
    "Янв","Фев","Мар","Апр","Май","Июн","Июл","Авг","Сен","Окт","Ноя","Дек",
  ];

  const equipment = useMemo(() => ({
    id: "150433",
    name: "Погрузчик фронтальный",
    inv: "150433",
    entered: "15.03.2019",
    age: "5 лет 3 месяца",
    mine: "Восточно-Жезказганский рудник",
    shaft: "Шахта №3",
    site: "Участок добычи",
    purpose: "Погрузочно-разгрузочные работы",
    typeReport: "Погрузчик фронтальный",
    type: "Погрузчик колесный",
    typeCommon: "Погрузчик колесный",
    repairNo: "РН-327715",
    article: "PGB-2024-XL",
  }), []);

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen relative flex items-center justify-center">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url(https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=80&w=2070&auto=format&fit=crop)",
          }}
        />
        <div className="absolute inset-0 bg-black/50" />

        <div className="relative w-[420px]">
          <Card className="rounded-2xl shadow-2xl">
            <CardHeader>
              <CardTitle className="text-center text-lg">Вход в систему учета ТО и ТР</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-3">
              <Input placeholder="Логин" />
              <Input placeholder="Пароль" type="password" />
              <Button onClick={() => setIsLoggedIn(true)}>Войти</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  const contentKey = `${nav}:${tab}:${year}`;

  return (
    <div className="min-h-screen bg-background">
      <div className="flex min-h-screen">
        <aside className="w-[260px] bg-blue-700 text-white p-4 flex flex-col gap-4">
          <div className="font-semibold tracking-tight">Учет ТО и ТР</div>
          <div className="grid gap-1">
            <NavItem active={nav === "machines"} title="МАШИНЫ" onClick={() => { setNav("machines"); setTab("card"); }} />
            <NavItem active={nav === "enterprises"} title="ПРЕДПРИЯТИЯ" onClick={() => setNav("enterprises")} />
            <NavItem active={nav === "admin"} title="АДМИНИСТРИРОВАНИЕ" onClick={() => setNav("admin")} />
            <NavItem active={nav === "logs"} title="ЛОГИРОВАНИЕ" onClick={() => setNav("logs")} />
            <NavItem active={nav === "summary"} title="СВОД" onClick={() => setNav("summary")} />
            <NavItem active={nav === "price"} title="ЦЕННИК" onClick={() => setNav("price")} />
          </div>
          <div className="mt-auto text-xs text-white/80">Демо-прототип</div>
        </aside>

        <main className="flex-1 p-6">
          <motion.div key={contentKey} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="grid gap-4">

            {nav === "machines" && (
              <>
                <div className="flex items-center gap-2">
                  <TabButton active={tab === "card"} title="Карта машин" onClick={() => setTab("card")} />
                  <TabButton active={tab === "to"} title="График ТО" onClick={() => setTab("to")} />
                  <TabButton active={tab === "tr"} title="График ТР" onClick={() => setTab("tr")} />
                  <TabButton active={tab === "report"} title="Свод" onClick={() => setTab("report")} />
                  <TabButton active={tab === "costs"} title="Затраты" onClick={() => setTab("costs")} />
                </div>

                {tab === "card" && (
                  <>
                    <div className="text-xl font-semibold">Карточка оборудования — {equipment.name}</div>

                    <KVTable
                      rows={[
                        { k: "Рудник", v: equipment.mine },
                        { k: "Шахта", v: equipment.shaft },
                        { k: "Участок", v: equipment.site },
                        { k: "Назначение", v: equipment.purpose },
                        { k: "Тип оборудования", v: equipment.type },
                        { k: "Наименование", v: equipment.name },
                        { k: "Инвентарный номер", v: equipment.inv },
                        { k: "Дата ввода", v: equipment.entered },
                        { k: "Возраст", v: equipment.age },
                      ]}
                    />
                  </>
                )}

                {tab === "to" && <ScheduleTO />}

                {tab === "costs" && <CostsMatrix />}

                {tab !== "card" && tab !== "to" && tab !== "costs" && (
                  <Card>
                    <CardContent className="p-6">Раздел в разработке</CardContent>
                  </Card>
                )}
              </>
            )}

            {nav === "enterprises" && (
              <>
                <div className="text-xl font-semibold">Предприятия</div>

                <div className="grid grid-cols-12 gap-4">
                  <Card className="col-span-4">
                    <CardContent className="p-4 grid gap-3">
                      <Select defaultValue="kzms">
                        <SelectTrigger>
                          <SelectValue placeholder="Выберите предприятие из списка..." />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="kzms">Компания группы Казахмыс</SelectItem>
                        </SelectContent>
                      </Select>

                      <EnterpriseTreeView
                        nodes={[
                          {
                            id: "root",
                            title: "Компания группы Казахмыс",
                            children: [
                              { id: "vjr", title: "Восточно‑Жезказганский рудник" },
                              { id: "ujr", title: "Южно‑Жезказганский рудник" },
                            ],
                          },
                        ]}
                      />
                    </CardContent>
                  </Card>

                  <Card className="col-span-8">
                    <CardHeader>
                      <CardTitle>Список оборудования</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>ID</TableHead>
                            <TableHead>Наименование</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          <TableRow>
                            <TableCell>150433</TableCell>
                            <TableCell>Погрузчик фронтальный</TableCell>
                          </TableRow>
                        </TableBody>
                      </Table>
                    </CardContent>
                  </Card>
                </div>
              </>
            )}

          </motion.div>
        </main>
      </div>
    </div>
  );
}
