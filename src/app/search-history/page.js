import SearchHistoryClient from "./SearchHistoryClient";

export const metadata = {
  title: "Search history",
  description: "Your saved searches and recently viewed listings on Ziphomz.",
};

export default function SearchHistoryPage() {
  return <SearchHistoryClient />;
}

