"use client";

import * as React from "react";
import { Link, useMatch } from "@tanstack/react-router";
import { ChevronRight, Home } from "lucide-react";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbSeparator } from "@/components/ui/breadcrumb";

interface Crumb {
  name: string;
  path: string;
  icon?: React.ComponentType<any>;
}

const Breadcrumbs = () => {
  const match = useMatch({ strict: false });

  const getCrumbs = (): Crumb[] => {
    const path = match?.pathname || "";
    const segments = path.split("/").filter(Boolean);
    const crumbs: Crumb[] = [{ name: "Home", path: "/", icon: Home }];

    let currentPath = "";
    segments.forEach((segment) => {
      currentPath += `/${segment}`;
      crumbs.push({
        name: segment.charAt(0).toUpperCase() + segment.slice(1).replace(/-/g, " "),
        path: currentPath,
      });
    });

    return crumbs;
  };

  return (
    <Breadcrumb className="mb-6">
      <BreadcrumbList>
        {getCrumbs().map((crumb, index) => (
          <React.Fragment key={crumb.path}>
            <BreadcrumbItem>
              <BreadcrumbLink>
                <Link to={crumb.path}>
                  {crumb.icon && <crumb.icon className="mr-1 h-4 w-4" />}
                  {crumb.name}
                </Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            {index < getCrumbs().length - 1 && <BreadcrumbSeparator>
              <ChevronRight className="h-4 w-4" />
            </BreadcrumbSeparator>}
          </React.Fragment>
        ))}
      </BreadcrumbList>
    </Breadcrumb>
  );
};

export default Breadcrumbs;