# All endpoints

## /api/songs

#### GET

- Získání všech songů jako list

## /api/temp

#### GET

- získání teploty uvnitř i venku
{
    "temp_in": 24,
    "temp_out": -14,
}

## /api/hum

#### GET

- získání vlhkosti uvnitř i venku
{
    "hum_in": 24,
    "hum_out": -14,
}

## /api/news?q=5&img=1

#### GET

- params:
  - q: int - quantity of news
  - img: int - 1 or 0 - if you want posts with image

- získání news
