import DonorSearch from "@/components/Donors/DonorSearch";

const SearchDonorsPage = () => {
  return (
    <section className="w-full py-16">
      <div className="mx-auto w-full max-w-[1180px] px-5">
        <h1 className="text-[26px] leading-8 font-bold text-ink sm:text-[32px] sm:leading-9">
          Search Donors
        </h1>
        <p className="mt-2 text-sm leading-5 text-subtle">
          Find voluntary donors by blood group and location. Contact details stay
          private until a donation is arranged.
        </p>

        <div className="mt-8">
          <DonorSearch />
        </div>
      </div>
    </section>
  );
};

export default SearchDonorsPage;
