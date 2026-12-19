import AllUsersTable from "@/components/Dashboard/AllUsersTable";

const AllUsersPage = () => {
  return (
    <section>
      <h1 className="text-2xl leading-8 font-bold text-ink">All Users</h1>
      <p className="mt-1 mb-6 text-sm leading-5 text-subtle">
        Manage every registered account: block users or change their role.
      </p>
      <AllUsersTable />
    </section>
  );
};

export default AllUsersPage;
