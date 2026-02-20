
export interface CourseItem {
  id: string;
  name: string;
}

export interface NavItem {
  label: string;
  href: string;
  hasDropdown?: boolean;
  dropdownItems?: CourseItem[];
}

export interface CourseCategory {
  id: string;
  title: string;

  icon: string;
  accentColor: string;
  description: string;
}
