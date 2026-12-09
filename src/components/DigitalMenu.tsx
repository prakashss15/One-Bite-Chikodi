import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { BookOpen, Search, X, ChevronDown } from "lucide-react";
import { menu, itemCount } from "../data/menu";
import type { Category, Diet } from "../data/types";

function CategoryRows({ category }: { category: Category }) {
  const [size, setSize] = useState(0);
  const reduced = useReducedMotion();
  return (
    <motion.article
      initial={reduced ? false : { y: 4 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.16 }}
      className="menugroup"
    >
      <header>
        <h3>{category.name}</h3>
        {category.sizes && (
          <div className="sizes" aria-label={category.name + " size"}>
            {category.sizes.map((s, i) => (
              <button
                key={s}
                aria-pressed={size === i}
                onClick={() => setSize(i)}
              >
                {s}
              </button>
            ))}
          </div>
        )}
      </header>
      {category.note && <p className="groupnote">{category.note}</p>}
      <ul>
        {category.items.map((item) => (
          <li key={[item.name, item.diet, item.subcategory].join("-")}>
            <div>
              <strong>
                {item.diet && (
                  <span
                    className={"diet " + item.diet}
                    aria-label={
                      item.diet === "veg" ? "Vegetarian" : "Non-vegetarian"
                    }
                    role="img"
                  />
                )}
                {item.name}
              </strong>
              {item.subcategory && <small>{item.subcategory}</small>}
              {item.note && <small>{item.note}</small>}
            </div>
            <b>
              {item.priceLabel ??
                (item.prices[size] != null
                  ? "₹" + item.prices[size]
                  : "Ask in store")}
            </b>
          </li>
        ))}
      </ul>
    </motion.article>
  );
}
export default function DigitalMenu({ showCards }: { showCards: () => void }) {
  const [category, setCategory] = useState("Burger");
  const [search, setSearch] = useState("");
  const [diet, setDiet] = useState<Diet | "">("");
  const tabs = [
    "All",
    "Burger",
    "Pizza",
    "Sandwich",
    "Wrap",
    "Snacks",
    "Shakes",
  ];
  const query = search.toLowerCase().trim();
  const results = menu
    .filter((c) => category === "All" || category === c.name)
    .map((c) => ({
      ...c,
      items: c.items.filter(
        (i) =>
          (!diet || i.diet === diet) &&
          [i.name, c.name, i.subcategory]
            .join(" ")
            .toLowerCase()
            .includes(query),
      ),
    }))
    .filter((c) => c.items.length);
  const reset = () => {
    setCategory("All");
    setSearch("");
    setDiet("");
  };
  return (
    <section id="menu" className="section menusection">
      <div className="wrap">
        <div className="sectionhead">
          <div>
            <span className="overline">The menu card</span>
            <h2>
              The full menu<span>.</span>
            </h2>
          </div>
          <button className="btn line" onClick={showCards}>
            <BookOpen size={17} /> View original menu
          </button>
        </div>
        <div className="menutools">
          <label className="search">
            <Search size={19} />
            <input
              type="search"
              aria-label="Search the full menu"
              placeholder={"Search " + itemCount + " menu items"}
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setCategory("All");
              }}
            />
          </label>
          <label className="select">
            <select
              aria-label="Dietary filter"
              value={diet}
              onChange={(e) => setDiet(e.target.value as Diet | "")}
            >
              <option value="">All dietary options</option>
              <option value="veg">Vegetarian</option>
              <option value="non-veg">Non-vegetarian</option>
            </select>
            <ChevronDown size={15} />
          </label>
        </div>
        <div className="tabs">
          {tabs.map((t) => (
            <button
              key={t}
              aria-pressed={category === t}
              onClick={() => setCategory(t)}
            >
              {t === "All" ? "All items" : t}
            </button>
          ))}
          <label className="select">
            <select
              aria-label="Browse all menu categories"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="All">All categories</option>
              {menu.map((c) => (
                <option key={c.name}>{c.name}</option>
              ))}
            </select>
            <ChevronDown size={15} />
          </label>
        </div>
        <div className="resultmeta">
          <span aria-live="polite">
            {results.reduce((s, c) => s + c.items.length, 0)} items
          </span>
          <span>
            <i className="diet veg" /> Veg <i className="diet non-veg" />{" "}
            Non-veg
          </span>
        </div>
        {results.length ? (
          results.map((c) => <CategoryRows key={c.name} category={c} />)
        ) : (
          <div className="empty">
            <h3>No matching items</h3>
            <button className="btn line" onClick={reset}>
              <X size={16} /> Clear filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
