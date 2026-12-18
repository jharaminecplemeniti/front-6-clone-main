
import { useState, useEffect, useRef } from "react";
import { useAuth } from "../context/AuthContext";
import "./AddRecipe.css";

const API_URL =
    "https://front6.edukacija.online/backend/wp-json/custom/v1/submit-recipe";

const CATEGORIES_URL =
    "https://front6.edukacija.online/backend/wp-json/wp/v2/vrsta-jela?per_page=100";

function AddRecipe() {
    const { token } = useAuth();

    const [title, setTitle] = useState("");
    const [excerpt, setExcerpt] = useState("");
    const [ingredients, setIngredients] = useState("");
    const [content, setContent] = useState("");
    const [prepTime, setPrepTime] = useState("");
    const [cookTime, setCookTime] = useState("");
    const [difficulty, setDifficulty] = useState("Lako");
    const [servings, setServings] = useState("");

    const [categories, setCategories] = useState([]);
    const [category, setCategory] = useState("");

    const [recipeImage, setRecipeImage] = useState(null);
    const [imagePreview, setImagePreview] = useState("");

    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");
    const [success, setSuccess] = useState(false);

    const imageInputRef = useRef(null);

    // Dohvaćanje WordPress kategorija
    useEffect(() => {
        fetch(CATEGORIES_URL)
            .then((response) => {
                if (!response.ok) {
                    throw new Error("Nije moguće dohvatiti kategorije.");
                }
                return response.json();
            })
            .then((data) => setCategories(data))
            .catch((error) => console.error(error));
    }, []);

    // Oslobađanje memorije za pregled fotografije
    useEffect(() => {
        return () => {
            if (imagePreview) {
                URL.revokeObjectURL(imagePreview);
            }
        };
    }, [imagePreview]);

    // Odabir fotografije
    const handleImageChange = (e) => {
        const file = e.target.files[0];

        if (!file) return;

        const allowedTypes = [
            "image/jpeg",
            "image/png",
            "image/webp",
        ];

        if (!allowedTypes.includes(file.type)) {
            alert("Odaberite JPG, PNG ili WebP fotografiju.");
            e.target.value = "";
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            alert("Fotografija ne smije biti veća od 5 MB.");
            e.target.value = "";
            return;
        }

        setRecipeImage(file);
        setImagePreview(URL.createObjectURL(file));
    };

    // Uklanjanje fotografije
    const removeImage = () => {
        setRecipeImage(null);
        setImagePreview("");

        if (imageInputRef.current) {
            imageInputRef.current.value = "";
        }
    };

    // Slanje recepta
    const handleSubmit = async (e) => {
        e.preventDefault();

        setLoading(true);
        setMessage("");
        setSuccess(false);

        try {
            const formData = new FormData();

            formData.append("title", title);
            formData.append("excerpt", excerpt);
            formData.append("content", content);
            formData.append("ingredients", ingredients);
            formData.append("prep_time", prepTime);
            formData.append("cook_time", cookTime);
            formData.append("difficulty", difficulty);
            formData.append("servings", servings);
            formData.append("category", category);

            if (recipeImage) {
                formData.append("recipe_image", recipeImage);
            }

            const response = await fetch(API_URL, {
                method: "POST",
                headers: {
                    Authorization: `Bearer ${token}`,
                },
                body: formData,
            });

            const data = await response.json();

            if (!response.ok || !data.success) {
                throw new Error(
                    data.message || "Slanje recepta nije uspjelo."
                );
            }

            setSuccess(true);
            setMessage(
                "Recept je uspješno poslan! Čeka odobrenje administratora."
            );

            // Čišćenje forme
            setTitle("");
            setExcerpt("");
            setIngredients("");
            setContent("");
            setPrepTime("");
            setCookTime("");
            setDifficulty("Lako");
            setServings("");
            setCategory("");
            removeImage();

        } catch (error) {
            setMessage(error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="add-recipe-page">
            <section className="add-recipe-container">

                <div className="add-recipe-heading">
                    <span>ŽLICA & ZAČIN</span>
                    <h1>Podijelite svoj recept</h1>
                    <p>
                        Svaki recept ima svoju priču.
                        Podijelite svoju s našom zajednicom!
                    </p>
                </div>

                <div className="add-recipe-notice">
                    <strong>Kako funkcionira?</strong>
                    <p>
                        Nakon slanja, vaš recept pregledava administrator.
                        Kada bude odobren, bit će objavljen na stranici.
                    </p>
                </div>

                <form
                    className="add-recipe-form"
                    onSubmit={handleSubmit}
                >
                    <h2>Osnovni podaci</h2>

                    <label htmlFor="recipe-title">
                        Naziv recepta *
                    </label>

                    <input
                        id="recipe-title"
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="Npr. Domaća štrudla od jabuka"
                        required
                    />

                    <label htmlFor="recipe-excerpt">
                        Kratki opis
                    </label>

                    <textarea
                        id="recipe-excerpt"
                        value={excerpt}
                        onChange={(e) => setExcerpt(e.target.value)}
                        placeholder="Ukratko opišite svoj recept..."
                        rows="3"
                    />

                    <label htmlFor="recipe-category">
                        Kategorija recepta *
                    </label>

                    <select
                        id="recipe-category"
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        required
                    >
                        <option value="">Odaberite kategoriju</option>

                        {categories.map((item) => (
                            <option key={item.id} value={item.id}>
                                {Number(item.parent) !== 0 ? "— " : ""}
                                {item.name.replace(/<[^>]*>/g, "")}
                            </option>
                        ))}
                    </select>

                    <h2>Fotografija recepta</h2>

                    <label htmlFor="recipe-image">
                        Odaberite naslovnu fotografiju
                    </label>

                    <input
                        ref={imageInputRef}
                        id="recipe-image"
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        onChange={handleImageChange}
                    />

                    {imagePreview && (
                        <div className="recipe-image-preview">
                            <img
                                src={imagePreview}
                                alt="Pregled fotografije recepta"
                            />

                            <button
                                type="button"
                                onClick={removeImage}
                            >
                                Ukloni fotografiju
                            </button>
                        </div>
                    )}

                    <h2>Sastojci i priprema</h2>

                    <label htmlFor="recipe-ingredients">
                        Sastojci *
                    </label>

                    <textarea
                        id="recipe-ingredients"
                        value={ingredients}
                        onChange={(e) => setIngredients(e.target.value)}
                        placeholder={"500 g brašna\n200 g šećera\n3 jaja\n..."}
                        rows="7"
                        required
                    />

                    <label htmlFor="recipe-content">
                        Postupak pripreme *
                    </label>

                    <textarea
                        id="recipe-content"
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                        placeholder={
                            "1. Pripremite sastojke.\n2. Pomiješajte ih...\n3. Pecite dok ne porumeni."
                        }
                        rows="10"
                        required
                    />

                    <h2>Detalji recepta</h2>

                    <div className="recipe-details-grid">

                        <div>
                            <label htmlFor="prep-time">
                                Vrijeme pripreme (min)
                            </label>

                            <input
                                id="prep-time"
                                type="number"
                                min="0"
                                value={prepTime}
                                onChange={(e) => setPrepTime(e.target.value)}
                                placeholder="30"
                            />
                        </div>

                        <div>
                            <label htmlFor="cook-time">
                                Vrijeme kuhanja/pečenja (min)
                            </label>

                            <input
                                id="cook-time"
                                type="number"
                                min="0"
                                value={cookTime}
                                onChange={(e) => setCookTime(e.target.value)}
                                placeholder="45"
                            />
                        </div>

                        <div>
                            <label htmlFor="servings">
                                Broj porcija
                            </label>

                            <input
                                id="servings"
                                type="number"
                                min="1"
                                value={servings}
                                onChange={(e) => setServings(e.target.value)}
                                placeholder="4"
                            />
                        </div>

                        <div>
                            <label htmlFor="difficulty">
                                Težina pripreme
                            </label>

                            <select
                                id="difficulty"
                                value={difficulty}
                                onChange={(e) => setDifficulty(e.target.value)}
                            >
                                <option value="Lako">Lako</option>
                                <option value="Srednje">Srednje</option>
                                <option value="Zahtjevno">Zahtjevno</option>
                            </select>
                        </div>

                    </div>

                    <button type="submit" disabled={loading}>
                        {loading ? "Šaljem recept..." : "Pošalji recept"}
                    </button>

                    {message && (
                        <div
                            className={`add-recipe-message ${
                                success ? "success" : "error"
                            }`}
                            role="status"
                        >
                            {message}
                        </div>
                    )}

                </form>
            </section>
        </main>
    );
}

export default AddRecipe;
