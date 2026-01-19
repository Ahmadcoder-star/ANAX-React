import React from "react";
import { Container } from "react-bootstrap";
import DealCard from "./DealCard";
import imageSecondary1 from "../assets/img/image1.png"
import imageSecondary2 from "../assets/img/image2.png"
import imageSecondary3 from "../assets/img/image3.png"
import imageSecondary4 from "../assets/img/image4.png"
import imageSecondary5 from "../assets/img/image5.jpg"
import imageSecondary6 from "../assets/img/image6.jpg"
import imageSecondary7 from "../assets/img/image7.jpg"
import imageSecondary8 from "../assets/img/image8.jpg"
import imageSecondary9 from "../assets/img/image9.jpg"
import imageSecondary10 from "../assets/img/image10.jpg"
import imageSecondary11 from "../assets/img/image11.jpg"
import imageSecondary12 from "../assets/img/image12.jpg"
import imageSecondary13 from "../assets/img/image13.jpg"

import imageMain1 from "../assets/img/New-York-City-NY.avif"
import imageMain2 from "../assets/img/New-York-City-NY.webp"
import imageMain3 from "../assets/img/Queens-NY.webp"
import imageMain4 from "../assets/img/New-York-City-NY.webp"
import imageMain5 from "../assets/img/Fort-Lauderdale-Florida.avif"
import imageMain6 from "../assets/img/Fort-Lauderdale-Florida.avif"
import imageMain7 from "../assets/img/Brooklyn-New-York.webp"
import imageMain8 from "../assets/img/Queens-New-York.webp"
import imageMain9 from "../assets/img/Fort-Myers-Florida.avif"
import imageMain10 from "../assets/img/Sacramento-CA.webp"
import imageMain11 from "../assets/img/Brooklyn-New-York.webp"
import imageMain12 from "../assets/img/Freeport-New-York.avif"
import imageMain13 from "../assets/img/Miami-Florida.webp"

const OpportunitiesSection = () => {
  return (
    <section className="opportunities">
      <Container>
        <h1 className="my-5 display-5 fw-semibold">Investment Opportunities</h1>

        <DealCard
          title="$11,000,000 Refinance Loan Required"
          subtitle="Multi-Family (Rental)"
          description="The Sponsor is looking to arrange $11 million in refinancing for a stabilized multi-family rental property located in Manhattan’s prestigious East Village neighborhood. This 27,496-square-foot asset exemplifies a high-quality, income-generating investment in one of New York City's most desirable residential markets. The refinancing initiative seeks to retire the existing debt of approximately $11 million through a strategically structured financial plan. This transaction will position the property for continued operational stability and enhanced long-term value creation within this thriving submarket."
          position="Senior"
          financingType="Refinance"
          amount="$11M"
          ltv="65%"
          propertyType="Multi-Family (Rental)"
          location="New York City, NY"
          imageMain={imageMain1}
          imageSecondary={imageSecondary1}
        />

        <DealCard
          title="$48,500,000 Bridge Loan Required"
          subtitle="Hospitality (Hotel)"
          description="The sponsor is looking for $48.5 million in senior financing for their New Yor City asset. This premier hotel, strategically positioned in the vibrant Chelsea submarket, spans 59,849 gross square feet and features 124 rooms, a rooftop bar, a full-service restaurant, and a state-of-the-art gym. The proposed senior loan will refinance existing debt while providing operational flexibility and resources for future enhancements. This financing structure offers a competitive, tailored solution to support sustained asset performance and unlock long-term value in one of Manhattan's most in-demand hospitality markets"
          position="Senior Debt"
          financingType="Bridge (Bridge-to-Perm)"
          amount="$48.5M"
          ltv="75%"
          propertyType="Hospitality (Hotel)"
          location="New York City, NY"
          imageMain={imageMain2}
          imageSecondary={imageSecondary2}
        />

        <DealCard
          title="$27,800,000 Bridge Loan Required"
          subtitle="Mixed-Use (Office & Retail)"
          description="The Sponsor looks to secure $27.8 million in bridge financing. The subject property is an 84,352-square-foot mixed-use asset comprising office and retail space, strategically located in a high-demand area of Queens, NY. The proposed bridge loan, representing 52% loan-to-value, will replace the existing debt on the property and provide flexibility for ongoing operations and enhancements. This financing structure offers a competitive solution to position the asset for sustained performance while maximizing value."
          position="Senior Debt"
          financingType="Bridge Loan"
          amount="$27.8M"
          ltv="52%"
          propertyType="Mixed-Use (Office & Retail)"
          location="Queens, NY"
          imageMain={imageMain3}
          imageSecondary={imageSecondary3}
        />

        <DealCard
          title="$16,000,000 Construction Loan Required"
          subtitle="Multi-Family (Rental)"
          description="The Sponsor is looking to secure $16 million in construction financing for the acquisition and development of a luxury multi-family rental development, offering 26,632 gross square feet of residential living space located in the Lower East Side of Manhattan. The total project cost is projected at $29.8 million. Financing is structured with 46% equity and 54% debt, ensuring a balanced approach to funding that mitigates risk while providing a solid foundation for the construction phase."
          position="Senior Debt"
          financingType="Construction Loan"
          amount="$16M"
          ltv="54%"
          propertyType="Multi-Family (Rental)"
          location="New York City, NY"
          imageMain={imageMain4}
          imageSecondary={imageSecondary4}
        />

        <DealCard
          title="$4,500,000 B-Piece of Construction Loan Required"
          subtitle="Multi-Family (Condo)"
          description="The lender is providing $96 million in construction financing for a riverfront development in Fort Lauderdale, zoned for 94 luxury condominium units. The project will consist of an 8-story building with 94 for-sale residential units, totaling 123,837 net sellable square feet, and a 175-space parking garage. Designed to stand out in the market, the development will feature a premium amenity package, including an infinity pool with cabanas, a state-of-the-art fitness center, a commercial kitchen, and a co-working suite. The lender is seeking $4.5 million in the B-Piece position of the construction loan."
          position="Senior Debt (B-Piece)"
          financingType="Construction Loan"
          amount="$4.5M"
          ltv="74%"
          propertyType="Multi-Family (Condo)"
          location="Fort Lauderdale, Florida"
          imageMain={imageMain5}
          imageSecondary={imageSecondary5}
        />

        <DealCard
          title="$30,000,000 Programmatic - Preferred Equity Required"
          subtitle="Multi-Family (Rental)"
          description="The sponsor is seeking $30 million in preferred equity to propel the development of an ultra-luxury multi-family property in Downtown Fort Lauderdale, Florida. This premier project will encompass 240,325 net rentable square feet, featuring 335 upscale apartments, 4,893 square feet of prime retail space, 539 parking spaces, and over 10,000 square feet of meticulously designed outdoor amenity areas."
          position="Preferred Equity"
          financingType="Preferred Equity"
          amount="$30M"
          propertyType="Multi-Family (Rental)"
          location="Fort Lauderdale, Florida"
          imageMain={imageMain6}
          imageSecondary={imageSecondary6}
        />

        <DealCard
          title="$15,000,000 Preferred Equity Required"
          subtitle="Distressed - Multi-Family (Rental)"
          description="The sponsor is seeking $15 million in preferred equity to advance the development of a luxury mixed-use property in Brooklyn, New York. This 76,232 gross square-foot project will feature 79 residential rental units and 4 retail spaces. The project has successfully completed its foundation and is eligible for the 421-A tax abatement."
          position="Preferred Equity"
          financingType="Preferred Equity"
          amount="$15M"
          propertyType="Distressed - Multi-Family (Rental)"
          location="Brooklyn, New York"
          imageMain={imageMain7}
          imageSecondary={imageSecondary7}
        />

        <DealCard
          title="$25,000,000 Refinancing Loan Required"
          subtitle="Multi-Family (Rental)"
          description="ANAX has been engaged by The Sponsor to secure $25M in refinancing for a completed multi-family rental development located in Queens, New York. This refinancing represents 67% loan-to-value upon stabilization and supports the 56,447 square-foot development. The project benefits from the 421-a tax incentive legislation and has been approved for a 15-year Industrial & Commercial Abatement Program (ICAP). Additionally, the developer is utilizing an inclusionary housing zoning bonus, which mandates that 20% of the units be affordable. Given the expected approval for the 421-a program, this requirement increases to 30%."
          position="Senior Debt"
          financingType="Permanent Loan"
          amount="$25M"
          ltv="67%"
          propertyType="Multi-Family (Rental)"
          location="Queens, New York"
          imageMain={imageMain8}
          imageSecondary={imageSecondary8}
        />

        <DealCard
          title="$71,900,220 Construction Loan Required"
          subtitle="Multi-Family (Condo)"
          description="The sponsor seeks $126.3M (77% CLTC) in construction financing. This financing includes $72M in senior debt (44% LTC) and $54.5M in C-Pace financing (33% LTC). The financing will be used to develop a 222-unit multi-family project located in Fort Myers, FL. This exciting project will create 588,636 gross square feet into a modern community with amenities including a three-tiered saltwater swimming pool, state-of-the-art fitness center, yoga room, virtual golf and more. Land acquisition is complete, with a total development cost estimated to be $163M once completed."
          position="Senior Debt"
          financingType="Construction Loan"
          amount="$72M"
          ltv="44%"
          propertyType="Land"
          location="Fort Myers, Florida"
          imageMain={imageMain9}
          imageSecondary={imageSecondary9}
        />

        <DealCard
          title="$19,366,771 Construction Loan Required"
          subtitle="Multi-Family (Rental)"
          description="The sponsor is seeks $49.7 million (75% LTC) in construction financing. This financing includes $19.3M in senior debt (37% LTC) and $20.3M in C-Pace financing (38% LTC). The financing will be used to develop a 207-unit multi-family project located in Sacramento, CA. This exciting project will transform 181,645 gross square feet into a modern community with amenities including office space, retail, and a rooftop terrace. Land acquisition is complete, with a total development cost estimated to be $52.9 million once completed. This project is anticipated to break ground end of summer 2024."
          position="Senior Debt"
          financingType="Construction Loan"
          amount="$19.3M"
          ltv="75%"
          propertyType="Land"
          location="Sacramento, CA"
          imageMain={imageMain10}
          imageSecondary={imageSecondary10}
        />

        {/* 11 */}
        <DealCard
          title="$135,000,000 Limited Partner Required"
          subtitle="Mixed-Use Panoramic Tower"
          description="Sponsor seeks a $135M Limited Partner (LP) to develop a 670-foot tall luxury mixed-use panoramic tower in Brooklyn, New York. This 375,000-square-foot project will offer 96 rental units, 58 condo units and 130 parking spaces. Amenities include rooftop pool, tennis court, fitness center, indoor lap pool, signature restaurant, and valet parking."
          financingType="Limited Partner (LP)"
          amount="$135M"
          propertyType="Mixed-Use"
          location="Brooklyn, New York"
          imageMain={imageMain11}
          imageSecondary={imageSecondary11}
        />

        <DealCard
          title="$55,000,000 Construction Loan Required"
          subtitle="Multi-Family (Rental)"
          description="Sponsor seeks a $55M construction loan to develop a multi-family rental property in Freeport, NY. This 163,800 gross-square-foot project will offer 200 rental units and 60 parking spaces. Amenities include rooftop, lounge, and fitness center."
          position="Senior Debt"
          financingType="Construction Loan"
          amount="$55M"
          ltv="70%"
          propertyType="Land"
          location="Freeport, New York"
          imageMain={imageMain12}
          imageSecondary={imageSecondary12}
        />

        <DealCard
          title="$15,000,000 Limited Partner Required"
          subtitle="Branded Multi-Family (Condo)"
          description="Sponsor seeks a $15M Limited Partner (LP) to develop a branded multi-family condo in Miami, Florida. This 409,118-square-foot project will offer 78 condo units with parking spaces. Amenities include rooftop pool and gym."
          financingType="Limited Partner (LP)"
          amount="$15M"
          propertyType="Multi-Family (Condo)"
          location="Miami, Florida"
          imageMain={imageMain13}
          imageSecondary={imageSecondary13}
        />
      </Container>
    </section>
  );
};

export default OpportunitiesSection;
