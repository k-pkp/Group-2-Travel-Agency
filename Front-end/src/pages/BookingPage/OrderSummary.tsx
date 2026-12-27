import { ratingLabel } from "@/lib/rating";
import { Button } from "@/components/ui/button";

interface PriceDetail {
  label: string;
  amount: string;
}

interface OrderSummaryProps {
  hotelName: string;
  roomType: string;
  rating: string;
  reviews: string;
  hotelImage: string;
  priceDetails: PriceDetail[];
  totalAmount: string;
  onContinue: () => void;
}

/** Price breakdown card shown beside the booking form. */
export function OrderSummary({
  hotelName,
  roomType,
  rating,
  reviews,
  hotelImage,
  priceDetails,
  totalAmount,
  onContinue,
}: OrderSummaryProps) {
  return (
    <div className="relative item-center shadow-[0px_4px_16px_0px_rgba(17,34,17,0.05)] bg-white min-w-60 overflow-hidden text-foreground flex-1 shrink basis-[0%] p-6 rounded-xl max-md:max-w-full max-md:px-5 flex flex-col">
      <div className="flex w-full items-center gap-4">
        <img
          src={hotelImage}
          alt={hotelName}
          className="h-24 w-24 shrink-0 rounded-xl object-cover"
        />
        <div className="flex min-w-0 flex-1 flex-col justify-center">
          <div className="w-full">
            <div className="text-base font-medium opacity-75">{hotelName}</div>
            <div className="text-lg font-semibold leading-snug mt-1">{roomType}</div>
          </div>
          <div className="flex w-full items-center gap-2 text-xs font-medium mt-4">
            <span className="rounded-md bg-primary px-2 py-1 text-sm font-bold text-primary-foreground">
              {Number(rating).toFixed(1)}
            </span>
            <span className="text-sm">
              <span className="font-bold">{ratingLabel(Number(rating))}</span> · {reviews} reviews
            </span>
          </div>
        </div>
      </div>
      <div className="bg-[rgba(17,34,17,0.25)] flex min-h-px w-full mt-4" />
      <div className="text-base font-medium mt-4">
        Your booking is protected by <span className="font-bold">Travelokè</span>
      </div>
      <div className="bg-[rgba(17,34,17,0.25)] flex min-h-0 w-full mt-4" />
      <div className="w-full text-base mt-4">
        <div className="font-semibold mb-2">Price Details</div>
        {priceDetails.map((detail, index) => (
          <div
            key={index}
            className="flex w-full gap-[40px_100px] justify-between mt-4"
          >
            <div className="font-medium">{detail.label}</div>
            <div className="font-semibold">{detail.amount}</div>
          </div>
        ))}
      </div>
      <div className="bg-[rgba(17,34,17,0.25)] flex min-h-px w-full mt-4" />
      <div className="flex w-full gap-[40px_100px] text-base justify-between mt-4">
        <div className="font-semibold">Total</div>
        <div className="font-semibold">{totalAmount}</div>
      </div>
      
      <Button 
        className="absolute bg-primary text-primary-foreground transition duration-500 hover:bg-primary/90 cursor-pointer font-medium py-3 mx-5 bottom-10 inset-x-0 text-lg"
        onClick={onContinue}
      >
        Continue
      </Button>
    </div>
  );
}