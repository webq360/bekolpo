import { baseApi } from "@/redux/api/baseApi";

const shopApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getAllCategory: builder.query<any, void>({
      query: () => ({
        url: "/category",
        method: "GET",
      }),
      transformResponse: (response: { data: any }) => {
        // Filter only active categories on frontend
        const allCategories = response.data || [];
        return allCategories.filter((cat: any) => cat.status === 'active' || !cat.status);
      },
    }),
    getFeaturedCategories: builder.query<any, void>({
      query: () => ({
        url: "/category",
        method: "GET",
      }),
      transformResponse: (response: { data: any }) => {
        // Filter categories that are BOTH featured AND active
        const allCategories = response.data || [];
        return allCategories.filter((cat: any) => 
          (cat.status === 'active' || !cat.status) && cat.isFeatured === true
        );
      },
    }),
    createCategory: builder.mutation({
      query: (data) => ({
        url: "/category/create-category",
        method: "POST",
        body: data,
      }),
    }),
    getSingleCategory: builder.query<any, string>({
      query: (slug) => ({
        url: `/category/${slug}`,
        method: "GET",
      }),
    }),
  }),
});

export const {
  useGetAllCategoryQuery,
  useGetFeaturedCategoriesQuery,
  useGetSingleCategoryQuery,
  useCreateCategoryMutation,
} = shopApi;
