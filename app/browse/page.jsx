import BrowseSearch from "../components/BrowseSearch";
import CategorySlider from "../components/CategorySlider";
import FilterSidebar from "../components/FilterSidebar";
import PlanEventBanner from "../components/PlanEventBanner";
import SortBar from "../components/SortBar";
import VendorList from "../components/VendorList";
import Pagination from "../components/Pagination";

export default function BrowsePage() {
  return (
    <main className="bg-(--background)">
      {/* Search Section */}
      <BrowseSearch />

      {/* Categories */}
      <CategorySlider />

      {/* Main Content */}
      <section className="mx-auto w-full ">
        <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
          {/* Left Sidebar */}
          <FilterSidebar />

          {/* Right Content */}
          <div className="space-y-6 px-10">
            
            {/* Sort */}
            <SortBar />

            {/* Banner */}
            <PlanEventBanner />

            {/* Vendor Cards */}
            <VendorList />

            {/* Pagination */}
            <Pagination />
          </div>
        </div>
      </section>
    </main>
  );
}