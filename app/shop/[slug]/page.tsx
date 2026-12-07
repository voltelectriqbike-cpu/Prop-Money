import ProductPage, {
  generateStaticParams as originalGenerateStaticParams,
  generateMetadata as originalGenerateMetadata,
} from "@/app/product/[slug]/page";

export const generateStaticParams = originalGenerateStaticParams;
export const generateMetadata = originalGenerateMetadata;
export default ProductPage;
