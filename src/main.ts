import dayjs from "dayjs";

type Recipe = {
    userId: number;
    // altre proprietà se servono
};

type Chef = {
    birthDate: string;
    // altre proprietà se servono
};

async function getChefBirthday(id: number): Promise<string> {
    let recipe: Recipe;
    try {
        const ricetta = await fetch(`https://dummyjson.com/recipes/${id}`);
        if (!ricetta.ok) throw new Error();
        recipe = await ricetta.json() as Recipe;
    } catch (error) {
        throw new Error(`non recupero la ricetta id${id}`);
    }
    if (!recipe || !recipe.userId) {
        throw new Error(`ricetta con ${id} non trovata!`);
    }
    let chef: Chef;
    try {
        const chefBirthday = await fetch(`https://dummyjson.com/users/${recipe.userId}`);
        if (!chefBirthday.ok) throw new Error();
        chef = await chefBirthday.json() as Chef;
    } catch (error) {
        throw new Error(`non recupero la chef id ${recipe.userId}`);
    }
    if (!chef || !chef.birthDate) {
        throw new Error(`Chef con id ${recipe.userId} non trovato`);
    }
    const DataIT = dayjs(chef.birthDate).format('DD/MM/YYYY');
    return DataIT;
}

(async () => {
    try {
        const birthday = await getChefBirthday(1);
        console.log("data di nascita dello chef", birthday);
    } catch (error: any) {
        console.error("errore", error.message);
    } finally {
        console.log("Fine Codice");
    }
})();