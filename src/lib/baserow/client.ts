// Client API Baserow avec fetch natif

const BASEROW_API_URL = "https://api.baserow.io/api/database/rows/table";

interface FetchOptions extends Omit<RequestInit, "body"> {
	params?: Record<string, string>;
	body?: Record<string, unknown>;
}

export async function baserowFetch<T>(
	tableId: string,
	options: FetchOptions = {},
): Promise<T> {
	const { params, body, ...fetchOptions } = options;

	const url = new URL(`${BASEROW_API_URL}/${tableId}/`);
	url.searchParams.set("user_field_names", "true");

	if (params) {
		for (const [key, value] of Object.entries(params)) {
			url.searchParams.set(key, value);
		}
	}

	const token = process.env.BASEROW_TOKEN;
	if (!token) {
		throw new Error("BASEROW_TOKEN is not defined in environment variables");
	}

	const response = await fetch(url.toString(), {
		...fetchOptions,
		headers: {
			Authorization: `Token ${token}`,
			"Content-Type": "application/json",
			...fetchOptions.headers,
		},
		body: body ? JSON.stringify(body) : undefined,
	});

	if (!response.ok) {
		const errorText = await response.text();
		throw new Error(
			`Baserow API error: ${response.status} ${response.statusText} - ${errorText}`,
		);
	}

	return response.json() as Promise<T>;
}

// Fetch une seule ligne par ID
export async function baserowFetchRow<T>(
	tableId: string,
	rowId: number,
): Promise<T> {
	const token = process.env.BASEROW_TOKEN;
	if (!token) {
		throw new Error("BASEROW_TOKEN is not defined in environment variables");
	}

	const url = `${BASEROW_API_URL}/${tableId}/${rowId}/?user_field_names=true`;

	const response = await fetch(url, {
		headers: {
			Authorization: `Token ${token}`,
			"Content-Type": "application/json",
		},
	});

	if (!response.ok) {
		const errorText = await response.text();
		throw new Error(
			`Baserow API error: ${response.status} ${response.statusText} - ${errorText}`,
		);
	}

	return response.json() as Promise<T>;
}

// Créer une nouvelle ligne
export async function baserowCreate<T>(
	tableId: string,
	data: Record<string, unknown>,
): Promise<T> {
	return baserowFetch<T>(tableId, {
		method: "POST",
		body: data,
	});
}

// Mettre à jour une ligne
export async function baserowUpdate<T>(
	tableId: string,
	rowId: number,
	data: Record<string, unknown>,
): Promise<T> {
	const token = process.env.BASEROW_TOKEN;
	if (!token) {
		throw new Error("BASEROW_TOKEN is not defined in environment variables");
	}

	const url = `${BASEROW_API_URL}/${tableId}/${rowId}/?user_field_names=true`;

	const response = await fetch(url, {
		method: "PATCH",
		headers: {
			Authorization: `Token ${token}`,
			"Content-Type": "application/json",
		},
		body: JSON.stringify(data),
	});

	if (!response.ok) {
		const errorText = await response.text();
		throw new Error(
			`Baserow API error: ${response.status} ${response.statusText} - ${errorText}`,
		);
	}

	return response.json() as Promise<T>;
}

// Supprimer une ligne
export async function baserowDelete(
	tableId: string,
	rowId: number,
): Promise<void> {
	const token = process.env.BASEROW_TOKEN;
	if (!token) {
		throw new Error("BASEROW_TOKEN is not defined in environment variables");
	}

	const url = `${BASEROW_API_URL}/${tableId}/${rowId}/`;

	const response = await fetch(url, {
		method: "DELETE",
		headers: {
			Authorization: `Token ${token}`,
		},
	});

	if (!response.ok) {
		const errorText = await response.text();
		throw new Error(
			`Baserow API error: ${response.status} ${response.statusText} - ${errorText}`,
		);
	}
}
