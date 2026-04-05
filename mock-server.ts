import { serve } from "bun";

const PORT = 8001;

const mockData = {
	config: {
		company_name: "ModaUI Local HQ",
		company_logo_full_url: { path: "https://modaui.com/logo.svg" },
		business_mode: "multi_vendor",
		currency_model: "single_currency",
		currency_symbol: "$",
	},
	categories: [
		{
			id: 1,
			name: "高端电子",
			slug: "electronics",
			icon_full_url: { path: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=800" },
		},
		{
			id: 2,
			name: "时尚女装",
			slug: "fashion",
			icon_full_url: { path: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800" },
		},
	],
	products: [
		{
			id: 1,
			name: "Elite X1 旗舰笔电",
			slug: "elite-x1",
			details: "搭载最新 AI 芯片的旗舰级生产力工具。",
			unit_price: 1999.0,
			current_stock: 50,
			images_full_url: [{ path: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800" }],
			thumbnail_full_url: { path: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800" },
			category_id: 1,
			variation: [{ type: "16GB / 512GB", price: 1999.0, qty: 25, sku: "X1-16-512" }],
		},
		{
			id: 2,
			name: "Moda Minimal 羊绒大衣",
			slug: "moda-coat",
			details: "100% 纯羊绒，意式极简裁剪。",
			unit_price: 899.0,
			current_stock: 20,
			images_full_url: [{ path: "https://images.unsplash.com/photo-1539533377285-30138d0574ed?w=800" }],
			thumbnail_full_url: { path: "https://images.unsplash.com/photo-1539533377285-30138d0574ed?w=800" },
			category_id: 2,
			variation: [{ type: "M / Black", price: 899.0, qty: 10, sku: "COAT-BLK-M" }],
		},
	],
};

console.log(`🚀 6valley Local Mock Server running on http://localhost:${PORT}`);

serve({
	port: PORT,
	async fetch(req) {
		const url = new URL(req.url);
		const path = url.pathname;

		// CORS Headers
		const headers = {
			"Access-Control-Allow-Origin": "*",
			"Access-Control-Allow-Methods": "GET, POST, OPTIONS",
			"Access-Control-Allow-Headers": "Content-Type, X-Software-Id, Authorization",
			"Content-Type": "application/json",
		};

		if (req.method === "OPTIONS") return new Response(null, { headers });

		console.log(`[Mock API] ${req.method} ${path}`);

		// Botble Response Wrapper
		const botbleResponse = (data: any, status = 200) => {
			return Response.json(
				{
					error: status >= 400,
					data: data,
					message: status >= 400 ? "Error occurred" : null,
				},
				{ headers, status },
			);
		};

		// --- Botble Ecommerce Endpoints (V1) ---
		if (path === "/api/v1/ecommerce/products") {
			if (req.method === "POST") {
				const body = await req.json();
				const newProduct = {
					id: Math.floor(Math.random() * 10000),
					slug: body.name.toLowerCase().replace(/ /g, "-"),
					description: body.description || "",
					content: body.content || "",
					image: body.images?.[0] || "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800",
					images: body.images || [],
					price: body.price || 999,
					sale_price: null,
					sku: body.sku || `SKU-${Math.random().toString(36).slice(2, 7).toUpperCase()}`,
					quantity: 100,
					...body,
				};
				mockData.products.push(newProduct);
				console.log("--- [Mock API] Product Created & Persisted:", newProduct.name);
				return botbleResponse(newProduct);
			}
			return botbleResponse(mockData.products);
		}

		if (path.startsWith("/api/v1/ecommerce/products/")) {
			const slug = path.split("/").pop();
			const product = mockData.products.find((p) => p.slug === slug || String(p.id) === slug);
			return product ? botbleResponse(product) : botbleResponse(null, 404);
		}

		if (path === "/api/v1/ecommerce/product-categories") {
			if (req.method === "POST") {
				const body = await req.json();
				const newCategory = {
					id: Math.floor(Math.random() * 1000),
					slug: body.name.toLowerCase().replace(/ /g, "-"),
					image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=800",
					...body,
				};
				mockData.categories.push(newCategory);
				console.log("--- [Mock API] Category Created & Persisted:", newCategory.name);
				return botbleResponse(newCategory);
			}
			return botbleResponse(mockData.categories);
		}

		// --- AI Mock Endpoints (V3) ---
		if (path === "/api/v3/seller/product/title-auto-fill") {
			return botbleResponse("AI Generated Title from Botble HQ");
		}
		if (path === "/api/v3/seller/product/description-auto-fill") {
			return botbleResponse("AI Generated Description from Botble HQ: Engineered for Botble performance.");
		}
		if (path === "/api/v3/seller/product/generate-title-suggestions") {
			return botbleResponse(["Elite Botble X1", "Main Edition Pro", "Advanced Node Beast"]);
		}

		return new Response(JSON.stringify({ message: "Endpoint not mocked" }), { status: 404, headers });
	},
});
