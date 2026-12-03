import { Fragment } from "react";
import { Link } from "react-router-dom";

const linkedCities = [
  { label: "Bothell", href: "/" },
  { label: "Kenmore", href: "/kenmore" },
  { label: "Kirkland", href: "/kirkland" },
  { label: "Woodinville", href: "/woodinville" },
  { label: "Bellevue", href: "/bellevue" },
  { label: "Everett", href: "/everett" },
];

/** One-line list of linked service areas shown under the bottom CTA on service pages. */
const ServiceAreaLinks = () => (
  <p className="mt-8 text-base text-muted-foreground">
    Serving{" "}
    {linkedCities.map((city, index) => (
      <Fragment key={city.href}>
        <Link to={city.href} className="font-semibold text-foreground underline-offset-4 hover:text-accent hover:underline">
          {city.label}
        </Link>
        {index < linkedCities.length - 1 ? ", " : ""}
      </Fragment>
    ))}{" "}
    and more
  </p>
);

export default ServiceAreaLinks;
