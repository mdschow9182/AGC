import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, ArrowRight } from "lucide-react";
import { Input } from "@/components/ui/input";
import { ROUTES } from "@/lib/routes";

interface SearchItem {
  label: string;
  path: string;
  category: string;
}

const SEARCH_ITEMS: SearchItem[] = [
  { label: "Dashboard", path: ROUTES.home, category: "Pages" },
  { label: "Architecture", path: ROUTES.architecture, category: "Pages" },
  { label: "Sensors", path: ROUTES.sensors, category: "Sensors" },
  { label: "Equipment", path: ROUTES.equipment, category: "Equipment" },
  { label: "Feedstock", path: ROUTES.feedstock, category: "Pages" },
  { label: "Purification", path: ROUTES.purification, category: "Pages" },
  { label: "Digestate", path: ROUTES.digestate, category: "Pages" },
  { label: "Maintenance", path: ROUTES.maintenance, category: "Pages" },
  { label: "Analytics", path: ROUTES.analytics, category: "Pages" },
  { label: "Reports", path: ROUTES.reports, category: "Reports" },
  { label: "Alerts", path: ROUTES.alerts, category: "Alerts" },
];

export function SearchBox() {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const matches = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return [];

    return SEARCH_ITEMS.filter((item) => {
      const haystack = `${item.label} ${item.category}`.toLowerCase();
      return haystack.includes(trimmed);
    }).slice(0, 6);
  }, [query]);

  useEffect(() => {
    if (!isOpen) {
      setActiveIndex(0);
    }
  }, [isOpen]);

  useEffect(() => {
    const handleClick = () => setIsOpen(false);
    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (!matches.length) return;

    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((current) => (current + 1) % matches.length);
      return;
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((current) => (current - 1 + matches.length) % matches.length);
      return;
    }

    if (event.key === "Enter") {
      event.preventDefault();
      const target = matches[activeIndex] ?? matches[0];
      if (target) {
        navigate(target.path);
        setIsOpen(false);
        setQuery("");
      }
    }
  };

  return (
    <div className="relative hidden md:block" onClick={(event) => event.stopPropagation()}>
      <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
      <Input
        value={query}
        onChange={(event) => {
          setQuery(event.target.value);
          setIsOpen(Boolean(event.target.value.trim()));
        }}
        onFocus={() => setIsOpen(Boolean(query.trim()))}
        onKeyDown={handleKeyDown}
        placeholder="Search pages, sensors, reports..."
        className="w-64 pl-9 border-border bg-muted"
      />

      {isOpen && (
        <div className="absolute left-0 top-12 z-20 w-80 rounded-lg border border-border bg-card/95 p-2 shadow-xl backdrop-blur">
          {matches.length > 0 ? (
            <div className="space-y-1">
              {matches.map((item, index) => (
                <button
                  key={item.label}
                  onClick={() => {
                    navigate(item.path);
                    setIsOpen(false);
                    setQuery("");
                  }}
                  className={`flex w-full items-center justify-between rounded-md px-3 py-2 text-left text-sm ${index === activeIndex ? "bg-primary/10 text-foreground" : "text-muted-foreground hover:bg-muted"}`}
                >
                  <span>
                    <span className="block font-medium text-foreground">{item.label}</span>
                    <span className="text-xs text-muted-foreground">{item.category}</span>
                  </span>
                  <ArrowRight className="h-4 w-4 text-muted-foreground" />
                </button>
              ))}
            </div>
          ) : (
            query.trim() && (
              <div className="rounded-md px-3 py-4 text-sm text-muted-foreground">No matching results.</div>
            )
          )}
        </div>
      )}
    </div>
  );
}
