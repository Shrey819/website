import { type FormEvent, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaSearch } from "react-icons/fa";
import { UI_IDS } from "../../../constants/identifiers";

const categories = [
  "All Categories",
  "Sensors",
  "PLCs and Controllers",
  "Drives and Motors",
  "Switchgear",
];

const SearchBar = () => {
  const [searchText, setSearchText] = useState("");
  const [category, setCategory] = useState(categories[0]);
  const navigate = useNavigate();

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const query = searchText.trim();

    if (!query) {
      navigate("/search");
      return;
    }

    const params = new URLSearchParams({ q: query });
    if (category !== categories[0]) {
      params.set("category", category);
    }

    navigate(`/search?${params.toString()}`);
  };

  return (
    <form className="search-bar" role="search" onSubmit={handleSubmit}>
      <label className="sr-only" htmlFor={UI_IDS.siteSearch}>
        Search products
      </label>
      <input
        id={UI_IDS.siteSearch}
        type="search"
        value={searchText}
        onChange={(event) => setSearchText(event.target.value)}
        placeholder="Search sensors, PLCs, drives..."
      />

      <label className="sr-only" htmlFor={UI_IDS.searchCategory}>
        Select category
      </label>
      <select
        id={UI_IDS.searchCategory}
        value={category}
        onChange={(event) => setCategory(event.target.value)}
      >
        {categories.map((item) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}
      </select>

      <button type="submit" aria-label="Search products">
        <FaSearch aria-hidden="true" />
        <span>Search</span>
      </button>
    </form>
  );
};

export default SearchBar;



