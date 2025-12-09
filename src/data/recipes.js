// src/data/recipes.js

const generateSlug = (title) => title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

const allRecipesData = [
  {
    title: "Spicy delicious chicken wings",
    image: "/banner.png",
    time: "30 Minutes",
    category: "Chicken",
    liked: true,
    author: {
        name: "John Smith",
        avatar: "https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://s3-alpha-sig.figma.com/img/2649/d4c7/dab521f6cd5545aa07040c074c97ef51?Expires=1762732800&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=iOT88nsqLVnCnWFnTtFdAmvZUAjxgPXDD~cFHyAjqbU6dGppA1IgvwZmi0lhxnOeN6SdW0wrJ6pFkkO-yt9hh5A5w~CS8KrJdBrAMC54SSTwk50~kFJA2dzNZBbWPgG9vpfxWOM4np~TqqiHBF9etEDWlT6yz8nPsCcU67xj-aED2S7X3CZyxw5ZxOIt1P-1O5Ha79FVvis2IbVX3SfYReNXg1PfiVBVu1p~RRuhRKFTjYFHmWx28UKqijGI1tGx8tJkTffvSFCfx7SjosaVM3Jg1kLNsXExu2k4KSJi4ZUZ5P3ti2zTNushzKuM6D9jsbfq97C380FPa46kCUwuaQ__"
    },
    date: "15 March 2022",
    prepTime: "10 Minutes",
    cookTime: "20 Minutes",
    description: "Lorem ipsum dolor sit amet, consectetuipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqut enim ad minim.",
    ingredients: {
        main: ['2 lbs chicken wings', '1/2 cup all-purpose flour', '1/2 tsp paprika', '1/2 tsp garlic powder', 'Salt and pepper to taste'],
        sauce: ['1/2 cup hot sauce', '1/4 cup melted butter', '1 tbsp honey', '1 tsp Worcestershire sauce'],
    },
    directions: [
        {step: 1, text: "Prepare the chicken", details: "Pat the chicken wings dry. In a large bowl, mix together flour, paprika, garlic powder, salt, and pepper. Toss the wings in the flour mixture until evenly coated."},
        {step: 2, text: "Cook the wings", details: "Fry the wings in hot oil until golden brown and crispy. Alternatively, bake at 400°F (200°C) for 45-50 minutes, flipping halfway through."},
        {step: 3, text: "Make the sauce", details: "In a separate bowl, whisk together the hot sauce, melted butter, honey, and Worcestershire sauce. Toss the cooked wings in the sauce until they are fully coated."},
    ],
    nutrition: [ {label: "Calories", value: "450 kcal"}, {label: "Total Fat", value: "30 g"}, {label: "Protein", value: "35 g"}, {label: "Carbohydrate", value: "10 g"}, {label: "Cholesterol", value: "150 mg"}],
  },
  {
    title: "Health Japanese Fried Rice",
    image: "https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://s3-alpha-sig.figma.com/img/91b8/8940/14c8464b47399978beaef54c6ab1a1ce?Expires=1762732800&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=PzNUMzY4OwDKfpZK8itU-asZLBqkU01Z7YEr49goaniBOpUd0KpqTHAeMfQnH~ctqhK5cdW~L139xMMy3zjDlalxctxGcVvDvfnJCItDVBv3WYmxGW59O1H4jCeGkIPmvOaRB4Cva1MIbg2btQUxsDzC8vOkLQwt-TnBUzhWlER0mIBexUKlkZ0Y-Vrk2AwO7qcxExE-2zvGocANzEVieU6xGobrQL4Q3RUvuvfCElGDjIWNEXm449JXT1XbmLpIpI2~xDbGRg06QtCnyE2xJsJ6Mxi1zM6dCiE5D2eO-g6u~F3bgXKy7u1DkrwNb6-DnUL0JU-XxHLT4aeCzAELXg__",
    time: "30 Minutes",
    category: "Healthy",
    liked: true,
    author: { name: "John Smith", avatar: "https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://s3-alpha-sig.figma.com/img/2649/d4c7/dab521f6cd5545aa07040c074c97ef51?Expires=1762732800&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=iOT88nsqLVnCnWFnTtFdAmvZUAjxgPXDD~cFHyAjqbU6dGppA1IgvwZmi0lhxnOeN6SdW0wrJ6pFkkO-yt9hh5A5w~CS8KrJdBrAMC54SSTwk50~kFJA2dzNZBbWPgG9vpfxWOM4np~TqqiHBF9etEDWlT6yz8nPsCcU67xj-aED2S7X3CZyxw5ZxOIt1P-1O5Ha79FVvis2IbVX3SfYReNXg1PfiVBVu1p~RRuhRKFTjYFHmWx28UKqijGI1tGx8tJkTffvSFCfx7SjosaVM3Jg1kLNsXExu2k4KSJi4ZUZ5P3ti2zTNushzKuM6D9jsbfq97C380FPa46kCUwuaQ__" },
    date: "15 March 2022",
    prepTime: "15 Minutes",
    cookTime: "15 Minutes",
    description: "A delicious and healthy take on a classic Japanese dish. Packed with vegetables and flavor, it's a perfect weeknight meal.",
    ingredients: {
        main: ['2 cups cooked rice, chilled', '1 cup mixed vegetables (peas, carrots, corn)', '1/2 cup diced chicken or tofu', '2 large eggs, beaten', '1/2 cup chopped asparagus'],
        sauce: ['2 tbsp soy sauce', '1 tbsp mirin', '1 tsp sesame oil'],
    },
    directions: [
        {step: 1, text: "Sauté aromatics", details: "In a large wok or skillet, heat oil over medium-high heat. Add garlic and ginger, and cook until fragrant.", image: "https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://s3-alpha-sig.figma.com/img/a189/2470/3d3ad37c1b04115b9d86b67b82023a90?Expires=1762732800&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=oPfbFx27P6Oo5F-PS-lht7blCHhbY6gGZAIw2aofXexPp0ar4yiJ~kVo~Z4TwyfzHtWMgmo~EIsJXHaeDbNmv48sPozeHGyzTeKpcnF4HUqeMGENefrM4GX6YsEPXa6T-gXE2H1uCxVEcIjin~eN3I6aL5IbuplkwkDdzqYqzP0T7WWRgroTekDwVX4yFTYcrb-ebBCrn6jIuV5MfZR-47p1Ag6vsuS0CZ8aN81f7utw2zC4diUBPZ8He2vbE2DsFrsHjMby57-dax5TdBdiSUtqI3iBdu65K7cmjfS0nqZ13GJ3Bz~9Cos7sA7gNhNtaVzsDKDCXhDTKG6jQoepZQ__"},
        {step: 2, text: "Cook protein and veggies", details: "Add chicken or tofu and cook until browned. Add the mixed vegetables and asparagus and cook until tender-crisp."},
        {step: 3, text: "Add rice and sauce", details: "Add the chilled rice to the skillet, breaking up any clumps. Pour the sauce over the rice and stir everything together until well combined and heated through. Push the rice to one side, pour the eggs into the empty side, and scramble. Mix the eggs into the rice."},
    ],
    nutrition: [ {label: "Calories", value: "219.9 kcal"}, {label: "Total Fat", value: "10.7 g"}, {label: "Protein", value: "7.9 g"}, {label: "Carbohydrate", value: "22.3 g"}, {label: "Cholesterol", value: "37.4 mg"}],
  },
  { title: "Big and Juicy Wagyu Beef Cheeseburger", image: "/public/image1.png", time: "30 Minutes", category: "Snack", liked: true },
  { title: "Fresh Lime Roasted Salmon with Ginger Sauce", image: "/public/image2.png", time: "30 Minutes", category: "Fish", liked: false },
  { title: "Strawberry Oatmeal Pancake with Honey Syrup", image: "/public/image3.png", time: "30 Minutes", category: "Breakfast", liked: false },
  { title: "Fresh and Healthy Mixed Mayonnaise Salad", image: "/public/image4.png", time: "30 Minutes", category: "Healthy", liked: true },
  { title: "Chicken Meatballs with Cream Cheese", image: "/public/image5.png", time: "30 Minutes", category: "Meat", liked: false },
  { title: "Fruity Pancake with Orange & Blueberry", image: "/public/image6.png", time: "30 Minutes", category: "Sweet", liked: true },
  { title: "The Best Easy One Pot Chicken and Rice", image: "/public/image7.png", time: "30 Minutes", category: "Snack", liked: false },
  { title: "The Creamiest Creamy Chicken and Bacon Pasta", image: "/public/image8.png", time: "30 Minutes", category: "Noodles", liked: false },
  { title: "Mixed Tropical Fruit Salad with Superfood Boosts", image: "https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://s3-alpha-sig.figma.com/img/f699/5460/a4292927efc17ee09591649f7a1b7364?Expires=1762732800&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=jDEGiXeedYtr8rvETBlPuUMnNaa9hLCl6nfZkjAQO1wiBKySW3ayz88YyrTHC~dOxP67m2vtKaOkc893kAFNQxG7Lrb~osOwQcGt4lelNMiJhq9OvP7PBdx6lEUba9F9SMb1RECdK604BIYNFrLWuBfRQ~crg5aSyqkGPOwIkzEuEmxEqKv5hRFjS1-FHw6pIYjZWXMoWJImIZWQSqGjCUBTUDrsGt7rSkY0xhX3reRvh-Hlkg4kWJstCs5Ras~zLSHgcAi2YQlGl1boD6Us6fxmkJ0sm-ScV53HFw1hiddrFStbOxOprnsC3Q0CCjn8dcFIxJJtrkv7tztLChbwbw__", time: "30 Minutes", category: "Healthy", liked: true },
  { title: "Ultimate Wagyu Beef Cheeseburger", image: "https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://s3-alpha-sig.figma.com/img/8513/aab8/ce4a091fb4a7a972e7f0ba7d653cedf2?Expires=1762732800&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=GAOEgwnfTol2dmiFz2B2sSBD2c-lkpmDbRflOmaFLIL8Jjv5Uw6LAJcN0zTSjVEFJUiqtKEkVpMQvmCwMUjNDGMtYArb-2NgmzxrMLCk7K-COA2zFx4Bp0uAsa62FgyB~UmUM6XsNJkebVyAUdx2cZTKOfzoo8OVuCV3YZHaNviDJzIVKqs-WOQy~V46PW4sectSWmk2Rxk4pdRcCl3fGSZDXvVw63yZP6OUJx1Hd-nhydaHHB3enNAPIaaLkiZmJ166JgDC7duH3tz3DGkr6Ur8eWxJ9xdvVJf~VRack6-aoibd~4cTaRpbvUJ~q3PKw2qSfTMxxw3GFF7rh7BMKQ__", time: "30 Minutes", category: "Western", liked: false },
  { title: "Cauliflower Walnut Vegetarian Taco Meat", image: "https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://s3-alpha-sig.figma.com/img/9bf6/c3de/19b579cff4368a1bfcba9e2f306d4c99?Expires=1762732800&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=tSjBaaomCAySF72Id8xhzpCeL0yxPcceLOsAVaRZQeUcPNE87ysekD~j7~ny~hZVHPwWX-si9s~2-FEAZIJPHm9-4H789-tHyMCV2G~AvJmqk27LrTUizig~Im1E5BsU9Fo4NWI29NrkJLI~w~7JLkXv1f~-OjItYEOOg~JdR01MfYAMwcZtP3aTgZW1vRHpMgenJeMYioEvi0xolQH2COxpVU47mxmpwHzq4tvVujDQzUe3j--T3EsnXWkuBPUwOsS4jkTu1B5v3iLS6dk55OFdnGU5~5WwqUNMqru4-~PMqBuVC2NeB5i97k1j7BhafNkkj2-vCFHvZpRrAZzZ3A__", time: "30 Minutes", category: "Eastern", liked: false },
];

const defaultDetails = {
    author: { name: "Andreas Paula", avatar: "https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://s3-alpha-sig.figma.com/img/2649/d4c7/dab521f6cd5545aa07040c074c97ef51?Expires=1762732800&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=iOT88nsqLVnCnWFnTtFdAmvZUAjxgPXDD~cFHyAjqbU6dGppA1IgvwZmi0lhxnOeN6SdW0wrJ6pFkkO-yt9hh5A5w~CS8KrJdBrAMC54SSTwk50~kFJA2dzNZBbWPgG9vpfxWOM4np~TqqiHBF9etEDWlT6yz8nPsCcU67xj-aED2S7X3CZyxw5ZxOIt1P-1O5Ha79FVvis2IbVX3SfYReNXg1PfiVBVu1p~RRuhRKFTjYFHmWx28UKqijGI1tGx8tJkTffvSFCfx7SjosaVM3Jg1kLNsXExu2k4KSJi4ZUZ5P3ti2zTNushzKuM6D9jsbfq97C380FPa46kCUwuaQ__" },
    date: "15 March 2022",
    prepTime: "15 Minutes",
    cookTime: "15 Minutes",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    ingredients: {
        main: ['Lorem ipsum dolor sit amet', 'Lorem ipsum dolor sit amet', 'Lorem ipsum dolor sit amet', 'Lorem ipsum dolor sit amet'],
        sauce: ['Lorem ipsum dolor sit amet', 'Lorem ipsum dolor sit amet', 'Lorem ipsum dolor sit amet'],
    },
    directions: [
        {step: 1, text: "Lorem ipsum dolor sit amet", details: "Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.", image: "https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://s3-alpha-sig.figma.com/img/a189/2470/3d3ad37c1b04115b9d86b67b82023a90?Expires=1762732800&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=oPfbFx27P6Oo5F-PS-lht7blCHhbY6gGZAIw2aofXexPp0ar4yiJ~kVo~Z4TwyfzHtWMgmo~EIsJXHaeDbNmv48sPozeHGyzTeKpcnF4HUqeMGENefrM4GX6YsEPXa6T-gXE2H1uCxVEcIjin~eN3I6aL5IbuplkwkDdzqYqzP0T7WWRgroTekDwVX4yFTYcrb-ebBCrn6jIuV5MfZR-47p1Ag6vsuS0CZ8aN81f7utw2zC4diUBPZ8He2vbE2DsFrsHjMby57-dax5TdBdiSUtqI3iBdu65K7cmjfS0nqZ13GJ3Bz~9Cos7sA7gNhNtaVzsDKDCXhDTKG6jQoepZQ__"},
        {step: 2, text: "Lorem ipsum dolor sit amet", details: "Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt."},
    ],
    nutrition: [ {label: "Calories", value: "219.9 kcal"}, {label: "Total Fat", value: "10.7 g"}, {label: "Protein", value: "7.9 g"}, {label: "Carbohydrate", value: "22.3 g"}, {label: "Cholesterol", value: "37.4 mg"}],
};

export const recipes = allRecipesData.map(recipe => ({
    ...defaultDetails,
    ...recipe,
    slug: generateSlug(recipe.title),
}));
