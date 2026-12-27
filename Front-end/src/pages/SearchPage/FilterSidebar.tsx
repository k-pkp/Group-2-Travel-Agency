import React from "react";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";

// Interface to define the expected props for the FilterSidebar component
interface FilterSidebarProps {
  priceRange: number[];
  onPriceRangeChange: (value: number[]) => void;
  rate: number;
  onRateChange: (value: number) => void;
}

// FilterSidebar component that receives filter options and handlers as props
const FilterSidebar: React.FC<FilterSidebarProps> = ({
  priceRange,
  onPriceRangeChange,
  rate,
  onRateChange,
}) => {
  // Other local state for filters (rating, freebies, amenities) remain here.
  const [priceExpanded, setPriceExpanded] = React.useState(true);
  const [ratingExpanded, setRatingExpanded] = React.useState(true);
  const [freebiesExpanded, setFreebiesExpanded] = React.useState(true);
  const [amenitiesExpanded, setAmenitiesExpanded] = React.useState(true);
  const [selectedFreebies, setSelectedFreebies] = React.useState<string[]>([]);
  const [selectedAmenities, setSelectedAmenities] = React.useState<string[]>([]);

  const handleRatingClick = (ratingLabel: string) => {
    const newRating = parseInt(ratingLabel); // "0+", "1+", etc. (we assume the number part)
    onRateChange(newRating === rate ? 0 : newRating);
  };

  const handleFreebieToggle = (freebie: string) => {
    setSelectedFreebies((prev) =>
      prev.includes(freebie) ? prev.filter((item) => item !== freebie) : [...prev, freebie]
    );
  };

  const handleAmenityToggle = (amenity: string) => {
    setSelectedAmenities((prev) =>
      prev.includes(amenity) ? prev.filter((item) => item !== amenity) : [...prev, amenity]
    );
  };


  const freebies = [
    "Free breakfast",
    "Free parking",
    "Free internet",
    "Free airport shuttle",
    "Free cancellation",
  ];

  const amenities = [
    "24hr front desk",
    "Air-conditioned",
    "Fitness",
    "Pool",
  ];

  return (
    <div>
      <div className="text-foreground text-xl font-semibold">Filters</div>

      {/* Price Filter */}
      <div className="w-full mt-8">
        <div className="flex w-full gap-[40px_100px] text-base text-foreground font-semibold whitespace-nowrap justify-between">
          <div>Price</div>
          <button onClick={() => setPriceExpanded(!priceExpanded)}>
            <img
              src={
                priceExpanded
                  ? "https://cdn.builder.io/api/v1/image/assets/TEMP/82fa5c47220d3d3579581d1764525cd5ef7adf74?placeholderIfAbsent=true"
                  : "https://cdn.builder.io/api/v1/image/assets/TEMP/113dccf007fe0f9340ab2127a43e7665d6eae6c4?placeholderIfAbsent=true"
              }
              className="aspect-[1] object-contain w-6 shrink-0"
              alt={priceExpanded ? "Collapse" : "Expand"}
            />
          </button>
        </div>
        {priceExpanded && (
          <div className="w-full mt-6">
            <Slider
              defaultValue={[50, 1200]}
              min={0}
              max={1500}
              step={50}
              value={priceRange}
              onValueChange={onPriceRangeChange}  // Use the prop callback
              className="w-full"
            />
            <div className="flex justify-between text-xs text-foreground font-medium whitespace-nowrap mt-4">
              <div>${priceRange[0]}</div>
              <div className="text-right">${priceRange[1]}</div>
            </div>
          </div>
        )}
      </div>

      {/* You can leave the rest of the filters (Rating, Freebies, Amenities) unchanged */}
      <div className="bg-[rgba(17,34,17,0.25)] flex min-h-px w-full mt-8" />
      <div className="w-full text-foreground whitespace-nowrap mt-8">
        <div className="flex w-full gap-[40px_100px] text-base font-semibold justify-between">
          <div>Rating</div>
          <button onClick={() => setRatingExpanded(!ratingExpanded)}>
            <img
              src={
                ratingExpanded
                  ? "https://cdn.builder.io/api/v1/image/assets/TEMP/113dccf007fe0f9340ab2127a43e7665d6eae6c4?placeholderIfAbsent=true"
                  : "https://cdn.builder.io/api/v1/image/assets/TEMP/82fa5c47220d3d3579581d1764525cd5ef7adf74?placeholderIfAbsent=true"
              }
              className="aspect-[1] object-contain w-6 shrink-0"
              alt={ratingExpanded ? "Collapse" : "Expand"}
            />
          </button>
        </div>
        {ratingExpanded && (
          <div className="mt-4 grid grid-cols-5 gap-2 text-sm font-semibold" role="radiogroup" aria-label="Minimum rating">
            {["0+", "1+", "2+", "3+", "4+"].map((ratingLabel) => {
              const is_selected = rate === parseInt(ratingLabel);
              return (
                <button
                  key={ratingLabel}
                  type="button"
                  role="radio"
                  aria-checked={is_selected}
                  className={`h-10 rounded-lg border transition ${
                    is_selected
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-input bg-white text-foreground hover:border-primary hover:text-primary"
                  }`}
                  onClick={() => handleRatingClick(ratingLabel)}
                >
                  {ratingLabel}
                </button>
              );
            })}
          </div>
        )}
      </div>
      <div className="bg-[rgba(17,34,17,0.25)] flex min-h-0 w-full mt-8" />
      <div className="w-full text-foreground mt-8">
        <div className="flex w-full gap-[40px_100px] text-base font-semibold whitespace-nowrap justify-between">
          <div>Freebies</div>
          <button onClick={() => setFreebiesExpanded(!freebiesExpanded)}>
            <img
              src={
                freebiesExpanded
                  ? "https://cdn.builder.io/api/v1/image/assets/TEMP/82fa5c47220d3d3579581d1764525cd5ef7adf74?placeholderIfAbsent=true"
                  : "https://cdn.builder.io/api/v1/image/assets/TEMP/113dccf007fe0f9340ab2127a43e7665d6eae6c4?placeholderIfAbsent=true"
              }
              className="aspect-[1] object-contain w-6 shrink-0"
              alt={freebiesExpanded ? "Collapse" : "Expand"}
            />
          </button>
        </div>
        {freebiesExpanded && (
          <div className="w-full text-sm font-medium mt-4">
            {freebies.map((freebie) => (
              <div
                key={freebie}
                className="flex w-full items-center gap-2 mt-2 first:mt-0"
              >
                <Checkbox
                  id={freebie.replace(/\s+/g, "-").toLowerCase()}
                  checked={selectedFreebies.includes(freebie)}
                  onCheckedChange={() => handleFreebieToggle(freebie)}
                  className="h-6 w-6 rounded-sm border-gray-400 data-[state=checked]:bg-primary"
                />
                <label
                  htmlFor={freebie.replace(/\s+/g, "-").toLowerCase()}
                  className="flex items-center gap-2 cursor-pointer"
                >
                  <div className="self-stretch my-auto">{freebie}</div>
                </label>
              </div>
            ))}
          </div>
        )}
      </div>
      <div className="bg-[rgba(17,34,17,0.25)] flex min-h-px w-full mt-8" />
      <div className="w-full text-foreground mt-8">
        <div className="w-full">
          <div className="flex w-full gap-[40px_100px] text-base font-semibold whitespace-nowrap justify-between">
            <div>Amenities</div>
            <button onClick={() => setAmenitiesExpanded(!amenitiesExpanded)}>
              <img
                src={
                  amenitiesExpanded
                    ? "https://cdn.builder.io/api/v1/image/assets/TEMP/113dccf007fe0f9340ab2127a43e7665d6eae6c4?placeholderIfAbsent=true"
                    : "https://cdn.builder.io/api/v1/image/assets/TEMP/82fa5c47220d3d3579581d1764525cd5ef7adf74?placeholderIfAbsent=true"
                }
                className="aspect-[1] object-contain w-6 shrink-0"
                alt={amenitiesExpanded ? "Collapse" : "Expand"}
              />
            </button>
          </div>
          {amenitiesExpanded && (
            <div className="flex w-full flex-col text-sm font-medium mt-4">
              {amenities.map((amenity) => (
                <div
                  key={amenity}
                  className="flex items-center gap-2 mt-2 first:mt-0"
                >
                  <Checkbox
                    id={amenity.replace(/\s+/g, "-").toLowerCase()}
                    checked={selectedAmenities.includes(amenity)}
                    onCheckedChange={() => handleAmenityToggle(amenity)}
                    className="h-6 w-6 rounded-sm border-gray-400 data-[state=checked]:bg-primary"
                  />
                  <label
                    htmlFor={amenity.replace(/\s+/g, "-").toLowerCase()}
                    className="flex items-center gap-2 cursor-pointer whitespace-nowrap"
                  >
                    <div className="self-stretch my-auto">{amenity}</div>
                  </label>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default FilterSidebar;