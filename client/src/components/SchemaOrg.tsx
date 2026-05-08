/**
 * SchemaOrg Component — ESGIOT LIMITED
 * Adds Schema.org structured data for better SEO
 */
export default function SchemaOrg() {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "ESGIOT LIMITED",
    "legalName": "ESGIOT LIMITED",
    "description": "香港领先的物联网和智能基础设施解决方案提供商，专注于IoT硬件、Super WiFi、地盘4S及通讯系统",
    "url": "https://www.esgiot.com",
    "logo": "https://www.esgiot.com/images/logo.png",
    "foundingLocation": "香港",
    "location": {
      "@type": "Place",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "香港九龙观塘",
        "addressLocality": "观塘",
        "addressRegion": "九龙",
        "addressCountry": "香港"
      }
    },
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+852 36980868",
      "email": "sales@cheer-teams.com",
      "contactType": "sales",
      "areaServed": "香港"
    },
    "sameAs": []
  };

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "ESGIOT LIMITED",
    "description": "提供IoT硬件、通讯系统、Super WiFi网络及地盘4S解决方案的设计、供应、安装及维护服务",
    "image": "https://www.esgiot.com/images/logo.png",
    "telephone": "+852 36980868",
    "email": "sales@cheer-teams.com",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "香港九龙观塘",
      "addressLocality": "观塘",
      "addressRegion": "九龙",
      "postalCode": "",
      "addressCountry": "香港"
    },
    "openingHours": "Mo-Sa 09:00-18:00",
    "serviceArea": {
      "@type": "GeoCircle",
      "name": "香港",
      "geoMidpoint": {
        "@type": "GeoCoordinates",
        "latitude": 22.3193,
        "longitude": 114.1694
      },
      "radius": 20000
    },
    "priceRange": "$$$",
    "category": [
      "物联网解决方案",
      "IoT硬件",
      "通讯系统",
      "Super WiFi",
      "地盘4S",
      "智能消防系统"
    ],
    "url": "https://www.esgiot.com"
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
    </>
  );
}
