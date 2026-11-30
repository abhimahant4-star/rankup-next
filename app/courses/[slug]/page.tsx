import { courseRoute } from "@/components/pages/coursePageRoute";

const route = courseRoute("courses");

export const dynamicParams = false;
export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.Page;
