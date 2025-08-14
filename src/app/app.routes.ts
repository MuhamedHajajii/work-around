import { Routes } from "@angular/router";
import { Home } from "./components/home/home";
import { NotFound } from "./components/not-found/not-found";
import { Gallery } from "./components/gallery/gallery";
import { Contact } from "./components/contact/contact";
import { About } from "./components/about/about";

export const routes: Routes = [
  {
    path: "",
    component: Home,
  },
  {
    path: "about",
    component: About,
  },
  {
    path: "contact",
    component: Contact,
  },
  {
    path: "gallery",
    component: Gallery,
  },
  {
    path: "not-found",
    component: NotFound,
  },
  {
    path: "**",
    redirectTo: "not-found",
    pathMatch: "full",
  },
];
