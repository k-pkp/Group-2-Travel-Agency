export function TermsAndConditions() {
  return (
    <div className="w-full text-foreground mt-16 max-md:max-w-full max-md:mt-10">
      <div className="w-full gap-2 text-2xl font-semibold max-md:max-w-full">
        Terms and Conditions
      </div>
      <div className="w-full text-sm font-normal leading-5 mt-[34px] max-md:max-w-full">
        <div className="w-full gap-2 text-xl font-medium whitespace-nowrap max-md:max-w-full">
          Payments
        </div>
        <div className="mt-4 max-md:max-w-full">
          If you are purchasing your ticket using a debit or credit card via the
          Website, we will process these payments via the automated secure
          common payment gateway which will be subject to fraud screening
          purposes.{" "}
        </div>
        <div className="mt-4 max-md:max-w-full">
          If you do not supply the correct card billing address and/or
          cardholder information, your booking will not be confirmed and the
          overall cost may increase. We reserve the right to cancel your booking
          if payment is declined for any reason or if you have supplied
          incorrect card information. If we become aware of, or is notified of,
          any fraud or illegal activity associated with the payment for the
          booking, the booking will be cancelled and you will be liable for all
          costs and expenses arising from such cancellation, without prejudice
          to any action that may be taken against us.
        </div>
        <div className="mt-4 max-md:max-w-full">
          Travelokè may require the card holder to provide additional payment
          verification upon request by either submitting an online form or
          visiting the nearest Travelokè office, or at the airport at the time of
          check-in. Travelokè reserves the right to deny boarding or to collect a
          guarantee payment (in cash or from another credit card) if the card
          originally used for the purchase cannot be presented by the cardholder
          at check-in or when collecting the tickets, or in the case the
          original payment has been withheld or disputed by the card issuing
          bank. Credit card details are held in a secured environment and
          transferred through an internationally accepted system.
        </div>
      </div>
      <div className="w-full mt-[34px] max-md:max-w-full">
        <div className="w-full gap-2 text-xl font-medium max-md:max-w-full">
          Contact Us
        </div>
        <div className="text-sm font-normal leading-5 mt-4 max-md:max-w-full">
          If you have any questions about our Website or our Terms of Use,
          please contact:
          <br />
          Travelokè Co.,Ltd
          <br />
          999 Phutthamonthon 4 Road
          <br />
          ICT Building, Mahidol University
          <br />
          Nakhon Pathom, Thailand
          <br />
          73170
          <br />
          Further contact details can be found at{" "}
        <a href="/member"><span className="underline">Traveloke/help</span></a>
          <br />
        </div>
      </div>
    </div>
  );
}
