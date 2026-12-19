addLayer("(", {
    name: "(", // This is optional, only used in a few places, If absent it just uses the layer id.
    symbol: "(", // This appears on the layer's node. Default is the id with the first letter capitalized
    position: 0, // Horizontal position within a row. By default it uses the layer id and sorts in alphabetical order
    startData() { return {
        unlocked: true,
		points: new Decimal(0),
        dialog: "",
        num: 0,
        num2: 0,
        inventory: [],
        bell: 0,
        safe: false,
        openattic: false,
        dirtylock: true,
        vipopen: false,
    }},
    color: "rgb(108, 108, 108)",
    requires: new Decimal(0), // Can be a function that takes requirement increases into account
    type: "none", // normal: cost to gain currency depends on amount gained. static: cost depends on how much you already have
    prestigeButtonText() {
        try {
            return `${player[this.layer].points.lt(1e3) ? (tmp[this.layer].resetDescription !== undefined ? tmp[this.layer].resetDescription : "Reset for ") : ""}+<b>${formatWhole(tmp[this.layer].resetGain)}</b> ${tmp[this.layer].resource} ${tmp[this.layer].resetGain.lt(100) && player[this.layer].points.lt(1e3) ? `<br><br>Next at ${(tmp[this.layer].roundUpCost ? formatWhole(tmp[this.layer].nextAt) : format(tmp[this.layer].nextAt))} ${tmp[this.layer].baseResource}` : ""} ${this.getResetGain().gte(this.cap()) ? "(CAPPED)" : ""}`
        }
        catch {
            return "Please wait..."
        }
    },
    tooltip: false,
    branches: ["C"],
    itemcheck() {
        for (i in tmp["("].clickables) {
            if (tmp["("].clickables[i].item) {
                if (player["("].inventory.includes(tmp["("].clickables[i].item)) {
                    layers["("].clickables[i].collected = true
                }
            }
        }
    },
    row: 0, // Row the layer is in on the tree (0 is the first row)
    gameview() {
        return 1
    },
    layerShown(){
        if (player.I.feature.c) {
            player[this.layer].shown = true
        }
        return player[this.layer].shown && player.gameview.includes(this.gameview())
    },
    infoboxes: {
        "1": {
            title: "(: ",
            body: "hi",
        },
        "2": {
            title: "): ",
            body: "hello",
        },
    },  
    milestones: {
    },
    buyables: {
        11: {
            title: "Break down door",
            description() {
                if (player["("].inventory.includes("Axe")) {
                    return "Break this door"
                }
                else {
                    return "You need a tool to break this down!"
                }
            },
            purchaseLimit: function() {
                let limit = new Decimal(15)

                return limit.floor()
            },
            unlocked() {return true},
            display() {
                return "Break down door, say about 15 hits will do<br>"+getBuyableAmount(this.layer, this.id)+'/15'
            },
            canAfford() {
                return player["("].inventory.includes("Axe")
            },
            buy() {
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
            },
        },
    },
    clickables: {
        9991: {
            canClick() {
                return !(player["("].num > 3)
            },
            onClick() {
                startChallenge("C", 16)
                showTab("C")
            },
            display() {
                return "<h2>Leave</h2>"
            }
            
        },
        11: {
            canClick() {
                let num = player["("].num
                let s = true


                if (num == 3) {
                    s = false
                }

                if (num == 3 && player["("].num2 == 4) {
                    s = true
                    player["("].num = 4
                }

                if (num == 12) {
                    s = false
                }


                return s
            },
            onClick() {
                let num = player["("].num
                player["("].num += 1 


                let inv = player["("].inventory
                if (num == 3) {
                    inv.push("House Key")
                }  
            },
            display() {
                let num = player["("].num
                let statement
                let answer
                let speaker = "("
                console.log(num)
                if (num == 0) {
                    statement = "Hey you! I need your help"
                    answer = "?"
                }
                if (num == 1) {
                    statement = "Me and my friend came here and he ran away to somewhere and I dont know where he is now."
                    answer = "Where am I"
                }
                if (num == 2) {
                    statement = "That does not matter right now. Explore this place and bring back information about where he is."
                    answer = "Ok..."
                }
                if (num == 3) {
                    statement = "I'll give you a key to the house. Check your inventory."
                    answer = "Ok."
                }
                if (num == 4) {
                    statement = ")! Where have you been?!?!"
                    answer = "..."
                }
                if (num == 5) {
                    speaker = ")"
                    statement = "Well long story..."
                    answer = "..."
                }
                if (num == 6) {
                    speaker = ")"
                    statement = "I found this really cool room so I went in and accidentally locked myself from the inside."
                    answer = "..."
                }
                if (num == 7) {
                    statement = "...whatever"
                    answer = "..."
                }
                if (num == 8) {
                    statement = "Anyways... You"
                    answer = "?"
                }
                if (num == 9) {
                    statement = "You helped me"
                    answer = "I did."
                }
                if (num == 10) {
                    statement = "So I will give something in return"
                    answer = "Ok"
                }
                if (num == 11) {
                    statement = "Let me be to your help"
                    answer = "Sure"
                }
                if (num == 12) {
                    statement = "You may now leave this place."
                    answer = "Ok."
                }

                tmp["("].infoboxes[1].title = speaker+":"
                tmp["("].infoboxes[1].body = statement
                return "<h2>"+answer+"</h2>"
            }
            
        },
        12: {
            canClick() {
                let num = player["("].num2
                let s = true


                if (num == 4) {
                    s = false
                }


                return s
            },
            onClick() {
                let num = player["("].num2
                player["("].num2 += 1 
            },
            display() {
                let num = player["("].num2
                let statement
                let answer
                if (num == 0) {
                    statement = "Oh hello"
                    answer = "Hi"
                }
                if (num == 1) {
                    statement = "Are you here for me?"
                    answer = "Yes"
                }
                if (num == 2) {
                    statement = "Are you here for me?"
                    answer = "Someone is looking for you."
                }
                if (num == 3) {
                    statement = "Oh! That must be ("
                    answer = "It is"
                }
                if (num == 4) {
                    statement = "Lets go outside then."
                    answer = "ok"
                }
                


                tmp["("].infoboxes[2].body = statement
                return "<h2>"+answer+"</h2>"
            }
            
        },





        //ITEMS

        21: {
            item: "Attic Key",
            collected: false,
            canClick() {
                return !this.collected
            },
            onClick() {
                player["("].inventory.push(this.item)
                this.collected = true
            },
            display() {
                if (this.collected) {
                    return "<h2>Collected!"
                }
                return "<h3>Collect</h3> <h2>"+this.item
            }
            
        },
        22: {
            item: "Axe",
            collected: false,
            canClick() {
                return !this.collected
            },
            onClick() {
                player["("].inventory.push(this.item)
                this.collected = true
            },
            display() {
                if (this.collected) {
                    return "<h2>You took an axe."
                }
                return "<h2>Take a tool?</h2>"
            }
            
        },
        23: {
            canClick() {
                return true
            },
            onClick() {
                let sound = new Audio('https://cdn.pixabay.com/audio/2022/01/18/audio_40c92a7330.mp3');
                sound.play()

                player["("].bell += 1

            },
            display() {
                return "<h2>Ring the bell."
            }
            
        },
        24: {
            item: "Weird Beverage",
            collected: false,
            canClick() {
                return !this.collected
            },
            onClick() {
                player["("].inventory.push(this.item)
                this.collected = true
            },
            display() {
                if (this.collected) {
                    return "<h2>It tasted metallic... Lets take another I like it."
                }
                return "<h2>Drink from it?</h2>"
            }
            
        },
        25: {
            item: "Soap",
            collected: false,
            canClick() {
                return !this.collected
            },
            onClick() {
                player["("].inventory.push(this.item)
                this.collected = true
            },
            display() {
                if (!this.collected) {
                    return "<h2>Take the soap?"
                }
                return "<h2>This might be useful...</h2>"
            }
            
        },
        26: {
            item: "Questionable Thoughts",
            collected: false,
            canClick() {
                return !this.collected
            },
            onClick() {
                //the evil scary for loop i must avoid.
                player["("].inventory.push(this.item)
                player["("].inventory.push(this.item)
                player["("].inventory.push(this.item)
                player["("].inventory.push(this.item)
                player["("].inventory.push(this.item)
                player["("].inventory.push(this.item)
                player["("].inventory.push(this.item)
                player["("].inventory.push(this.item)
                player["("].inventory.push(this.item)
                player["("].inventory.push(this.item)
                player["("].inventory.push(this.item)
                player["("].inventory.push(this.item)
                player["("].inventory.push(this.item)
                player["("].inventory.push(this.item)
                player["("].inventory.push(this.item)
                player["("].inventory.push(this.item)
                player["("].inventory.push(this.item)
                player["("].inventory.push(this.item)
                player["("].inventory.push(this.item)
                player["("].inventory.push(this.item)
                player["("].inventory.push(this.item)
                player["("].inventory.push(this.item)
                player["("].inventory.push(this.item)
                player["("].inventory.push(this.item)
                player["("].inventory.push(this.item)
                player["("].inventory.push(this.item)
                player["("].inventory.push(this.item)
                player["("].inventory.push(this.item)
                player["("].inventory.push(this.item)
                player["("].inventory.push(this.item)
                player["("].inventory.push(this.item)
                player["("].inventory.push(this.item)
                player["("].inventory.push(this.item)
                player["("].inventory.push(this.item)
                player["("].inventory.push(this.item)
                player["("].inventory.push(this.item)
                player["("].inventory.push(this.item)
                player["("].inventory.push(this.item)
                player["("].inventory.push(this.item)
                player["("].inventory.push(this.item)
                player["("].inventory.push(this.item)
                player["("].inventory.push(this.item)
                player["("].inventory.push(this.item)
                player["("].inventory.push(this.item)
                player["("].inventory.push(this.item)
                player["("].inventory.push(this.item)
                player["("].inventory.push(this.item)
                player["("].inventory.push(this.item)
                player["("].inventory.push(this.item)
                player["("].inventory.push(this.item)
                player["("].inventory.push(this.item)
                player["("].inventory.push(this.item)
                player["("].inventory.push(this.item)
                player["("].inventory.push(this.item)
                player["("].inventory.push(this.item)
                player["("].inventory.push(this.item)
                player["("].inventory.push(this.item)
                player["("].inventory.push(this.item)
                player["("].inventory.push(this.item)
                player["("].inventory.push(this.item)
                player["("].inventory.push(this.item)
                player["("].inventory.push(this.item)
                player["("].inventory.push(this.item)
                player["("].inventory.push(this.item)
                player["("].inventory.push(this.item)
                player["("].inventory.push(this.item)
                player["("].inventory.push(this.item)
                player["("].inventory.push(this.item)
                player["("].inventory.push(this.item)
                player["("].inventory.push(this.item)
                player["("].inventory.push(this.item)
                player["("].inventory.push(this.item)
                player["("].inventory.push(this.item)
                player["("].inventory.push(this.item)
                player["("].inventory.push(this.item)
                player["("].inventory.push(this.item)
                player["("].inventory.push(this.item)
                player["("].inventory.push(this.item)
                player["("].inventory.push(this.item)
                player["("].inventory.push(this.item)
                player["("].inventory.push(this.item)
                player["("].inventory.push(this.item)
                player["("].inventory.push(this.item)
                player["("].inventory.push(this.item)
                player["("].inventory.push(this.item)
                player["("].inventory.push(this.item)
                player["("].inventory.push(this.item)
                player["("].inventory.push(this.item)
                player["("].inventory.push(this.item)
                player["("].inventory.push(this.item)
                player["("].inventory.push(this.item)
                player["("].inventory.push(this.item)
                player["("].inventory.push(this.item)
                player["("].inventory.push(this.item)
                player["("].inventory.push(this.item)
                player["("].inventory.push(this.item)
                player["("].inventory.push(this.item)
                player["("].inventory.push(this.item)
                player["("].inventory.push(this.item)
                player["("].inventory.push(this.item)
                this.collected = true
            },
            display() {
                if (!this.collected) {
                    return "<h2>Take a dump?"
                }
                return "<h2>That felt nice. You are flooded with questionable thoughts.</h2>"
            }
            
        },
        27: {
            item: "VIP key",
            collected: false,
            canClick() {
                return !this.collected && player["("].safe
            },
            onClick() {
                player["("].inventory.push(this.item)
                this.collected = true
            },
            display() {
                if (!player["("].safe) {
                    return "<h2>Locked!!1!!!11!!!!</h2>"
                }
                if (this.collected) {
                    return "<h2>Collected!"
                }
                return "<h3>Collect</h3> <h2>"+this.item
            }
            
        },
        28: {

            canClick() {
                return player["("].inventory.includes("Attic Key")
            },
            onClick() {
                player["("].openattic = true
            },
            display() {
                if (!player["("].openattic) {
                    return "<h2>Enter attic?</h2>"
                }
                return "<h2>You need a key</h2>"
            }
            
        },
        29: {

            canClick() {
                if (player["("].dirtylock && !player["("].inventory.includes("Soap")) {
                    return false
                }
                if (player["("].dirtylock && player["("].inventory.includes("Soap")) {
                    return true
                }
                if (player["("].inventory.includes("VIP key")) {
                    return true
                }
            },
            onClick() {
                if (player["("].dirtylock && player["("].inventory.includes("Soap")) {
                    player["("].dirtylock = false
                    
                }
                if (!player["("].dirtylock && player["("].inventory.includes("VIP key")) {
                    player["("].vipopen = true
                }
            },
            display() {
                if (player["("].dirtylock && !player["("].inventory.includes("Soap")) {
                    return "This keyhole is way too dirty for me to put the key in."
                }
                if (player["("].dirtylock && player["("].inventory.includes("Soap")) {
                    return "This keyhole is way too dirty for me to put the key in. Use the soap"
                }
                return "<h2>You need a key</h2>"
            }
            
        },
        
    },
    tabFormat: {
        "Start": {
            content() {
                let x = [
                    //["microtabs", "stuff"],
                    ["infobox", "1"],
                    "blank",
                    ["clickable",11],
                    ["clickable",9991],
                    "blank",
                ]

                return x
            },
    
            unlocked() {return true}
        },
        "Inventory": {
            content() {
                let x = [
                    ["display-text",player["("].inventory.join("<br>")],
                    "blank",
                    "blank",
                ]

                return x
            },
    
            unlocked() {return player["("].num >= 3}
        },
        "House": {
            content() {
                let x = [
                    ["microtabs", "house"],
                    "blank",
                    "blank",
                ]

                return x
            },
    
            unlocked() {return true}
        },
    },
    microtabs: {
        house: {
            "Basement": {
                content: [
                    "blank",
                    ["microtabs", "basement"],
                    "blank",
                    "blank",
                ],
            },
            "Ground": {
                content: [
                    "blank",
                    ["display-text", "What a rich looking place. Lets explore!"],
                    "blank",
                    ["microtabs", "ground"],
                    "blank",
                    "blank",
                ],
            },
            "Floor 1": {
                content: [
                    "blank",
                    ["microtabs", "floor1"],
                    "blank",
                ],
            },
            "Floor 2": {
                content: [
                    "blank",
                    ["microtabs", "floor2"],
                    "blank",
                ],
            },
            "Floor 3": {
                content: [
                    "blank",
                    ["microtabs", "floor3"],
                    "blank",
                ],
            },
        },
        basement: {
            "Pile of boxes": {
                content: [
                    "blank",
                    ["microtabs", "basement_boxes"],
                    "blank",
                    "blank",
                ],
            },
            "Mysterious Painting": {
                content: [
                    "blank",
                    ["display-text", "Its a painting of a woman from the 1700s. This looks like it could sell for alot of money."],
                    "blank",
                    "blank",
                ],
            },
            "Tools": {
                content: [
                    "blank",
                    ["display-text", "Its a pile of tools, Take one?"],
                    ["clickable", 22],
                    "blank",
                    "blank",
                ],
            },
            "Map": {
                content: [
                    "blank",
                    ["display-text", "A map of this house. It looks like the attic requires a key..."],
                    "blank",
                    "blank",
                ],
            },
            "Newsletter": {
                content: [
                    "blank",
                    ["display-text", 'Its a faded out newsletter, "Local Man found with red substance that poses as a world thre" the rest is too hard to read.'],
                    "blank",
                    "blank",
                ],
            },
        },
        basement_boxes: {
            "Box 1": {
                content: [
                    "blank",
                    ["display-text", "Nothing here..."],
                    "blank",
                    "blank",
                ],
            },
            "Box 2": {
                content: [
                    "blank",
                    ["display-text", "Nothing here..."],
                    "blank",
                    "blank",
                ],
            },
            "Box 3": {
                content: [
                    "blank",
                    ["display-text", "A key!"],
                    ["clickable", 21],
                    "blank",
                    "blank",
                ],
            },
            "Box 4": {
                content: [
                    "blank",
                    ["display-text", "Nothing here..."],
                    "blank",
                    "blank",
                ],
            },
        },
        ground: {
            "Entrance": {
                content: [
                    "blank",
                    ["display-text", "Fancy looking door"],
                    "blank",
                    "blank",
                ],
            },
            "Reception": {
                content: [
                    "blank",
                    ["display-text", "Its a bell..."],
                    ["clickable", 23],
                    "blank",
                    "blank",
                ],
            },
            "Couch": {
                content: [
                    "blank",
                    ["display-text", "I think I should stay on track"],
                    "blank",
                    "blank",
                ],
            },
            "Beverage dispenser": {
                content: [
                    "blank",
                    ["display-text", "It looks like water but slightly grey"],
                    ["clickable", 24],
                    "blank",
                    "blank",
                ],
            },
        },
        floor1: {
            "Door": {
                content: [
                    "blank",
                    ["display-text", "Its a door to a room that needs a key."],
                    () => {
                        if (player["("].vipopen) {
                            return ["microtabs", "viproom"]
                        }
                        else {
                            return ["clickable", 29]
                        }
                    },
                    "blank",
                    "blank",
                ],
            },
            "Bed": {
                content: [
                    "blank",
                    ["display-text", "I really do think I should stay on track"],
                    "blank",
                    "blank",
                ],
            },
            "Bathroom": {
                content: [
                    "blank",
                    ["display-text", "Why would someone go in here??"],
                    ["microtabs", "bathroom"],
                    "blank",
                    "blank",
                ],
            },
            "Safe": {
                content: [
                    "blank",
                    ["display-text", "There is a safe! Finally something useful."],
                    ["raw-html", `<input id="lb-safe-code" type="number" placeholder="Code?" value=""><button id="lb-safe-confirm" onclick="    if (document.getElementById('lb-safe-code').value == '1414') {player['('].safe = true}">Confirm</button>`],
                    "blank",
                    ["clickable", 27],
                    "blank",
                ],
            },
        },
        floor2: {
            "Empty Storage Room": {
                content: [
                    "blank",
                    ["display-text", "Useless."],
                    "blank",
                    "blank",
                ],
            },
        },
        floor3: {
            "Attic": {
                content: [
                    "blank",
                    ["display-text", "You look up and there is a ladder leading to a door with a key."],
                    () => {
                        if (player["("].openattic) {
                            return ["microtabs", "attic"]
                        }
                        else {
                            return ["clickable", 28]
                        }
                    },
                    "blank",
                    "blank",
                ],
            },
        },
        bathroom: {
            "Sink": {
                content: [
                    "blank",
                    ["display-text", "There is a sink here, and soap."],
                    ["clickable", 25],
                    "blank",
                    "blank",
                ],
            },
            "Toilet": {
                content: [
                    "blank",
                    ["display-text", "Its a toilet, dont you dare."],
                    ["clickable", 26],
                    "blank",
                    "blank",
                ],
            },
            "Bin": {
                content: [
                    "blank",
                    ["display-text", "Very dirty"],
                    "blank",
                    "blank",
                ],
            },
            "Mirror": {
                content: [
                    "blank",
                    ["display-text", "You see yourself in the mirror, you look closer and see someone who should hurry up with their goal."],
                    "blank",
                    "blank",
                ],
            },
        },
        attic: {
            "Room": {
                content: [
                    "blank",
                    ["display-text", "This room has a door that cant ope- yeah screw it lets just break it down"],
                    () => {
                        if (getBuyableAmount("(", 11) < 15) {
                            return ["buyable", 11]
                        }
                        else {
                            return ["microtabs", "atticroom"]
                        }
                    },
                    "blank",
                    "blank",
                ],
            },
            "Boxes": {
                content: [
                    "blank",
                    ["display-text", "Lets leave these ones."],
                    "blank",
                    "blank",
                ],
            },
            "Window": {
                content: [
                    "blank",
                    ["display-text", "Nice view outside, I still see ( waiting for me"],
                    "blank",
                    "blank",
                ],
            },
        },
        atticroom: {
            "Boxes": {
                content: [
                    "blank",
                    ["display-text", "Lets leave these ones as well."],
                    "blank",
                    "blank",
                ],
            },
            "Code": {
                content: [
                    "blank",
                    ["display-text", 'Theres a piece of paper here. "EMERGENCY CODE TO SAFE, PLEASE KEEP THIS PRIVATE. 1414" this is useful I should remember it.'],
                    "blank",
                    "blank",
                ],
            },
        },
        viproom: {
            ")": {
                content() {
                    let x = [
                        //["microtabs", "stuff"],
                        "blank",
                        ["infobox", "2"],
                        "blank",
                        ["clickable",12],
                        "blank",
                    ]

                    return x
                },
            },
        }
    },
})
