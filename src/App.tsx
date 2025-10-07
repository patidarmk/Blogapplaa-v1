import * as React from 'react'
import { 
  createRouter, 
  RouterProvider, 
  createRootRoute, 
  createRoute, 
  Outlet 
} from '@tanstack/react-router'
import { Sonner } from "@/components/ui/sonner"
import { TooltipProvider } from "@/components/ui/tooltip"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import Layout from "./components/Layout"
import Home from "./pages/Home"
import PostsList from "./pages/PostsList"
import PostDetail from "./pages/PostDetail"
import CreatePost from "./pages/CreatePost"
import Categories from "./pages/Categories"
import SearchPage from "./pages/Search"
import About from "./pages/About"
import Contact from "./pages/Contact"
import NotFound from "./pages/NotFound"

const queryClient = new QueryClient()

const rootRoute = createRootRoute({
  component: () => (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Sonner />
        <Layout>
          <Outlet />
        </Layout>
      </TooltipProvider>
    </QueryClientProvider>
  ),
})

const homeRoute = createRoute({ getParentRoute: () => rootRoute, path: '/', component: Home })
const postsRoute = createRoute({ getParentRoute: () => rootRoute, path: '/posts', component: PostsList })
const postDetailRoute = createRoute({ getParentRoute: () => rootRoute, path: '/posts/$slug', component: PostDetail })
const createPostRoute = createRoute({ getParentRoute: () => rootRoute, path: '/create-post', component: CreatePost })
const categoriesRoute = createRoute({ getParentRoute: () => rootRoute, path: '/categories', component: Categories })
const searchRoute = createRoute({ getParentRoute: () => rootRoute, path: '/search', component: SearchPage })
const aboutRoute = createRoute({ getParentRoute: () => rootRoute, path: '/about', component: About })
const contactRoute = createRoute({ getParentRoute: () => rootRoute, path: '/contact', component: Contact })
const notFoundRoute = createRoute({ getParentRoute: () => rootRoute, path: '*', component: NotFound })

const routeTree = rootRoute.addChildren([
  homeRoute, postsRoute, postDetailRoute, createPostRoute, categoriesRoute, searchRoute, aboutRoute, contactRoute, notFoundRoute
])

const router = createRouter({ routeTree, defaultPreload: 'intent' as const, defaultPreloadStaleTime: 0 })

declare module '@tanstack/react-router' {
  interface Register { router: typeof router }
}

const App = () => <RouterProvider router={router} />

export default App