import pandas as pd
import folium
from folium import CircleMarker

df = pd.read_csv('train_gpt4.csv')

area_coords = {
    "Beverly Hills": [34.0736, -118.4004],
    "Woodland Hills": [34.1683, -118.6059],
    "Pasadena": [34.1478, -118.1445],
    "Glendale": [34.1425, -118.2551],
    "Inglewood": [33.9617, -118.3531],
    "Downtown LA": [34.0407, -118.2468],
    "Griffith Park / Los Feliz": [34.1367, -118.2942],
    "Malibu": [34.0259, -118.7798],
    "Westwood": [34.0614, -118.4441],
    "Santa Monica": [34.0195, -118.4912],
    "Culver City": [34.0211, -118.3965],
    "Silver Lake": [34.0900, -118.2606],
    "Burbank": [34.1808, -118.3089],
    "East LA": [34.0311, -118.2105],
    "West Hollywood": [34.0900, -118.3617],
    "Hawthorne": [33.9164, -118.3526],
    "Echo Park": [34.0782, -118.2606],
    "Montebello": [34.0140, -118.1138],
    "Venice": [33.9850, -118.4695]
}

df['latitude'] = df['location'].map(lambda x: area_coords.get(x, [None, None])[0])
df['longitude'] = df['location'].map(lambda x: area_coords.get(x, [None, None])[1])
df = df.dropna(subset=['latitude', 'longitude'])

def get_color(label):
    return '#081d58' if label == 1 else '#a6cee3'

la_map = folium.Map(location=[34.0522, -118.2437], zoom_start=10, tiles='Esri.WorldImagery')

for _, row in df.iterrows():
    CircleMarker(
        location=[row['latitude'], row['longitude']],
        radius=15,
        color=get_color(row['label']),
        fill=True,
        fill_color=get_color(row['label']),
        fill_opacity=0.7,
        popup=f"{row['location']}: {'Earthquake' if row['label']==1 else 'No Earthquake'}"
    ).add_to(la_map)

la_map.save("LA_quake_map.html")
import webbrowser
webbrowser.open("LA_quake_map.html")
