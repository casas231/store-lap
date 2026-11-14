export default function Banner() {
    return (
        <div
            id="Banner"
            className="carousel slide mt-3"
            data-bs-ride="carousel"
        >
            <div className="carousel-inner rounded">
                <div className="carousel-item active">
                    <img
                        src="/images/banners/b1.jpg"
                        className="d-block w-100"
                        alt="B1"
                    />
                </div>

                <div className="carousel-item">
                    <img
                        src="/images/banners/b2.jpg"
                        className="d-block w-100"
                        alt="B2"
                    />
                </div>

                <div className="carousel-item">
                    <img
                        src="/images/banners/b3.jpg"
                        className="d-block w-100"
                        alt="B3"
                    />
                </div>
            </div>

            <button
                className="carousel-control-prev"
                type="button"
                data-bs-target="#Banner"
                data-bs-slide="prev"
            >
                <span
                    className="carousel-control-prev-icon"
                    aria-hidden="true"
                />
                <span className="visually-hidden">Trước</span>
            </button>

            <button
                className="carousel-control-next"
                type="button"
                data-bs-target="#Banner"
                data-bs-slide="next"
            >
                <span
                    className="carousel-control-next-icon"
                    aria-hidden="true"
                />
                <span className="visually-hidden">Sau</span>
            </button>
        </div>
    );
}
