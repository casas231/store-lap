import Link from "next/link";

type Props = {
    page: number;
    lastPage: number;
    searchParams: Record<string, string | undefined>;
};

export default function Pagination({ page, lastPage, searchParams }: Props) {
    if (lastPage <= 1 && page === 1) return null;

    const href = (p: number) => {
        const params = new URLSearchParams();
        for (const [key, value] of Object.entries(searchParams)) {
            if (value !== undefined && key !== "page") params.set(key, value);
        }
        if (p > 1) params.set("page", String(p));
        return `?${params}`;
    };

    const start = Math.max(1, page - 2);
    const end = Math.min(lastPage, page + 2);
    const pages = Array.from({ length: Math.max(0, end - start + 1) }, (_, i) => start + i);

    return (
        <nav aria-label="Các trang">
            <ul className="pagination justify-content-center mt-3">
                <li className={`page-item ${page <= 1 ? "disabled" : ""}`}>
                    {page <= 1 ? (
                        <span className="page-link" aria-disabled="true" aria-label="Trước">
                            &laquo;
                        </span>
                    ) : (
                        <Link className="page-link" href={href(page - 1)} aria-label="Trước">
                            &laquo;
                        </Link>
                    )}
                </li>

                {pages.map((p) => (
                    <li
                        key={p}
                        className={`page-item ${p === page ? "active" : ""}`}
                        aria-current={p === page ? "page" : undefined}
                    >
                        <Link className="page-link" href={href(p)}>
                            {p}
                        </Link>
                    </li>
                ))}

                <li className={`page-item ${page >= lastPage ? "disabled" : ""}`}>
                    {page >= lastPage ? (
                        <span className="page-link" aria-disabled="true" aria-label="Tiếp">
                            &raquo;
                        </span>
                    ) : (
                        <Link className="page-link" href={href(page + 1)} aria-label="Tiếp">
                            &raquo;
                        </Link>
                    )}
                </li>
            </ul>
        </nav>
    );
}
