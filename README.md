# Afforest

Afforest is a web wrapper based app that i created as a little passion project.
at times, the code demanded blood sweat and tears but nonetheless, its a pretty good, although a little buggy application.

for embassy reviewer: yo, ik the screenshot on the project thumbnail is wrong but since this has a prev ship i cant change it without someone with internal toolings access does it, like cloud but he alr busy aff, i cant bother him too much either.. soo, is this a matter thats ignorable? if so id request that it just be ignored. ive asked in embassy-help soo if he free i bet bro will change it for me.. thxx 

its an application designed such that people all over the world can use it to log trees at their surroundings and/or log trees they planted themselves.
they can take a picture of the tree and log its location, the type of tree and its age. this data is stored in a supabase cloud database, and can be acessed by anyone through the app, you can look at the location of trees, and collect data by using the pin+radius or the freehand draw with which you can draw onto a certain area to know some stats of the trees in the area.

its a simple app, hope you enjoy using it.

ive only released the android ver. but feel free to fork this repo and use PWABuilder to generate an ios installer, this is opensource with no need for attribution.

Ai disclosure: the very first frontend was made by ai, which i changed and desloppifyed it. some complex logic in js that i couldnt make was made by ai and the messy code of mine was refactored by ai. mainly just to make it neater and easier to read, and i had to use github-copilot to fix code i could not get working. i also did use github-copilot to do repetetive tasks, like the modularity and reusiblity that i did not give myself in the color scheme, so i had to make a scheme for one page and tell ai to apply it to the rest. and also did use it ti make the tailwind stuff work properly and also added the URI history thingy. i tried for a while but i had to use it.

i used GreenLight editor extension in vs code to redo all the frontend and typed the code a lil diffrent here and there for things that cant be edited in the extension. since i used a visual editor extansion i didnt change too much from the old on cause i kinda liked the layout. but did rewrite it and finally refactored all the html into modules, with a special tag i learned how to make from claude, and changed the ai color scheme, which is, now i think bout it, was badd. therefore the frontend is desloppified and finna good. you can chk the old and new in the screenies folder. there should be both but only the new ones are in the readme.

keyfeatures include the analytics map allowing you to analyze tree data in a specific area, pretty neat huh?
if you tap on the tree markers on the map you will see a small popup in which you can view details and also open the full detail view.
the tech i used is leaflet for the maps, and fa-icons for just about all the icons, i.e all the assets except the icon. 
using a supabase database table to store all the stuff, i made the key and url public so you can access it, wether your own program to read and analyze data, or smh like that
idk how exactly the maps work, that code is pretty much beyond me, same for the freehanddraw so i used ai to do all that. 
this is a good challenge frfr

btw here are a few screenshots from the app,

![alt text](<screenies/Screenshot_20261218_230917.png>)
the homepage, with a counter, a map and attributions,
![alt text](<screenies/Screenshot_20261218_230931.png>)
the map page, where you can view the map with all the trees, it serves little purpose functionally buts its pretty appealing frfr
![alt text](<screenies/Screenshot_20261218_230941.png>)
the blog feed, with pics i took, loveley pics, i do have more. i deleted the demo_add.js cause it dosent serve a purpose anymore.
the database api keys have row level protection so anyone can insert and read but deletion and stuff is only upto me. feel free to do analysis with your own apps thru this.
![alt text](<screenies/Screenshot_20261218_231518.png>)
the analytics page, the most funtional page, allows you to gather geographic data on trees, like if you wanna know how many trees are in ur area, what types and all that stuff, check this out.
![alt text](<screenies/Screenshot_20261218_231016.png>)
the create page, only works on phone, but accessible through the inspect element phone switch button, idk how to fix that but imma look into that.
![alt text](<screenies/Screenshot_20261227_162109.png>)
this is just the supabase page with the database, which is just a table with all the info, which records all the stuff, so if you wanna delete a post you made just give me the id and i can do that

future improvements:
i think i might go ahead and give the ablity to make accounts and stuff with options to post anonymously or with acc id, with ablity to create clubs cause that might be fun and serve as a good feature for gardening groups, or non-profit afforestation groups to keep track of how many trees they planted and leaderboards. thats gonna take a lot more js learning cause i dont wanna rely on ai too much. 
