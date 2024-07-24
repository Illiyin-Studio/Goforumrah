import React from "react";
import { Services } from "@/types/enums";
import { getEnumAsArray } from "@/lib/enumsHelper";
import Layout from "@/components/layout";
import AgentNavbar from "@/components/layout/agentNavbar";
import Footer from "@/components/layout/footer";
import SearchHotel from "@/components/pages/agent/searchAgent/hotel";
import SearchFlights from "@/components/pages/agent/searchAgent/flights";
import SearchBookTransfer from "@/components/pages/agent/searchAgent/book-transfer";
import SearchTourPackage from "@/components/pages/agent/searchAgent/tour-package";

interface IProps {
  service: Services;
}

const Search = (props: IProps) => {
  const { service } = props;
  const pages = {
    [Services.Hotel]: <SearchHotel />,
    [Services.Flights]: <SearchFlights />,
    [Services.CarHire]: <SearchBookTransfer />,
    [Services.TourPackage]: <SearchTourPackage />,
  };

  return (
    <Layout>
      <AgentNavbar />
      {pages[service]}
      <Footer />
    </Layout>
  );
};

export async function getStaticPaths() {
  return {
    paths: getEnumAsArray(Services).map((key) => ({
      params: { service: Services[key] },
    })),
    fallback: false,
  };
}

export async function getStaticProps(context) {
  return {
    props: { service: context.params.service },
  };
}

export default Search;
