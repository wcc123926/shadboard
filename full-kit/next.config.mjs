import createMDX from "@next/mdx"

const HOME_PATHNAME = process.env.HOME_PATHNAME || "/dashboards/analytics"

/** @type {import('next').NextConfig} */
const nextConfig = {
  pageExtensions: ["js", "jsx", "md", "mdx", "ts", "tsx"],
  transpilePackages: ["lucide-react"],

  async redirects() {
    const redirects = [
      {
        source: "/docs",
        destination: "/docs/overview/introduction",
        permanent: true,
      },
      {
        source: "/:lang/apps/email",
        destination: "/:lang/apps/email/inbox",
        permanent: true,
      },
    ]

    if (HOME_PATHNAME) {
      redirects.push(
        {
          source: "/:lang",
          destination: HOME_PATHNAME,
          permanent: true,
          has: [
            {
              type: "cookie",
              key: "next-auth.session-token",
            },
          ],
        },
        {
          source: "/:lang",
          destination: HOME_PATHNAME,
          permanent: true,
          has: [
            {
              type: "cookie",
              key: "__Secure-next-auth.session-token",
            },
          ],
        }
      )
    }

    return redirects
  },
}

const withMDX = createMDX({
  // Add markdown plugins here, as desired
})

// Merge MDX config with Next.js config
export default withMDX(nextConfig)
