addLayer("%", {
    name: "%", // This is optional, only used in a few places, If absent it just uses the layer id.
    symbol: "%", // This appears on the layer's node. Default is the id with the first letter capitalized
    position: 1, // Horizontal position within a row. By default it uses the layer id and sorts in alphabetical order
    startData() { return {
        points: new Decimal(0),
        unlocked: true,
        shown: false,

        boostunlock: {
            lp: false,
            a: false,
            "&": false,
            a: false,
            b: false,
            c: false,
            d: false,
            e: false,
            f: false,
            g: false,
        },

        boost: {
            lp: new Decimal(0),
            a: new Decimal(0),
            "&": new Decimal(0),
            a: new Decimal(0),
            b: new Decimal(0),
            c: new Decimal(0),
            d: new Decimal(0),
            e: new Decimal(0),
            f: new Decimal(0),
            g: new Decimal(0),
        },
        
        effect: {
            
        },

        amtcap: new Decimal(50),

    }},
    color: "rgb(114, 114, 114)",
    glowColor: "rgb(255, 0, 0)",
    requires() {return new Decimal(0)}, // Can be a function that takes requirement increases into account
    resource: "%", // Name of prestige currency
    baseResource: "LP", // Name of resource prestige is based on
    baseAmount() {return player.points}, // Get the current amount of baseResource
    type: "normal", // normal: cost to gain currency depends on amount gained. static: cost depends on how much you already have
    update(diff) {
        player[this.layer].effect.lp = clickableEffect("%",11)
        player[this.layer].effect.a = clickableEffect("%",21)
        player[this.layer].effect["&"] = clickableEffect("%",31)
        player[this.layer].effect.b = clickableEffect("%",41)
        player[this.layer].effect.c = clickableEffect("%",51)
        player[this.layer].effect.d = clickableEffect("%",61)
        player[this.layer].effect.e = clickableEffect("%",71)
        player[this.layer].effect.f = clickableEffect("%",81)
        player[this.layer].effect.g = clickableEffect("%",91)
        player[this.layer].effect.h = clickableEffect("%",101)



    },
    getResetGain() {
        let req = new Decimal(player.points.add(1).log(10)).div(308)
        return req
    },
    getNextAt() {
        let req = player.points

        return req
    },
    canReset() {
        try {
            return true
        }
        catch {
            return false
        }
    },
    exponent: 1, // Prestige currency exponent
    branches: ["I", "%"],
    gainMult() { // Calculate the multiplier for main currency from bonuses
        mult = new Decimal(1)
        return mult
    },
    gainExp() { // Calculate the exponent on main currency from bonuses
        exp = new Decimal(1)
        return exp
    },
    row: 9, // Row the layer is in on the tree (0 is the first row)
    hotkeys: [
        {key: "p", description: "P: Reset for prestige points", onPress(){if (canReset(this.layer)) doReset(this.layer)}},
    ],
    layerShown(){
        if (hasMilestone("I", 1)) {
            player[this.layer].shown = true
        }
        return player[this.layer].shown
    },
    infoboxes: {
        format: {
            title: "Perma",
            body: "This layer includes upgrades that stay forever and is not a layer full of microtransations despite how the layer looks<br>",
        }
    },
    milestones: {
        2: {
            requirementDescription: "200 Total %",
            effectDescription: "",
            unlocked() {return true},
            done() {return player[this.layer].total.gte(200)},
        },
        
        
    },
    clickables: {
        11: {
            layerid: "lp",
            title() {
                if (!player[this.layer].boostunlock[this.layerid]) {
                    return "Unlock LP"
                }
                else {
                    return "Insert % into LP"
                }

            },
            requirement() {
                return player.I.infinities.gte(100)
            },
            canClick() {return player[this.layer].points.gt(0) || (player.I.infinities.gte(this.requirement()) && !player[this.layer].boostunlock[this.layerid]) && player[this.layer].boost[this.layerid].lt(player[this.layer].amtcap)},
            onClick() {
                if (!player[this.layer].boostunlock[this.layerid]) {
                    if (this.requirement()) {
                        player[this.layer].boostunlock[this.layerid] = true
                    }
                }
                else {
                    if (player[this.layer].boost[this.layerid].add(player[this.layer].points).gte(player[this.layer].amtcap)) {
                        player[this.layer].boost[this.layerid] = player[this.layer].amtcap
                    }
                    else {
                        player[this.layer].boost[this.layerid] = player[this.layer].boost[this.layerid].add(player[this.layer].points)
                    }
                    player[this.layer].points = new Decimal(0)
                }

            },
            display() {
                if (!player[this.layer].boostunlock[this.layerid]) {
                    return "<h3>Requires 100 Infinities</h3>"
                }
                else {
                    return "Boosting LP gain exponent by "+format(this.effect(player[this.layer].boost[this.layerid]).times(100))+"%<br>You have "+format(player[this.layer].boost[this.layerid])+"<br>Insert "+format(player[this.layer].points)+" %"
                }
            },
            effect() {
                let x = player[this.layer].boost[this.layerid]


                let eff = x.add(1).log(1e9)



                if (x.gte(20)) {
                    eff = new Decimal(20).add(1).log(1e9).add(x.sub(20).add(1).log(1e50))
                }
                if (!x) {
                    x = new Decimal(1)
                    return x
                }
                return eff
            },
            style() {
                return {
                    width: "250px"
                }
            }
            
        },
        21: {
            layerid: "a",
            title() {
                if (!player[this.layer].boostunlock[this.layerid]) {
                    return "Unlock A"
                }
                else {
                    return "Insert % into A"
                }

            },
            requirement() {
                return player.I.infinities.gte(250)
            },
            canClick() {return player[this.layer].points.gt(0) || (player.I.infinities.gte(this.requirement()) && !player[this.layer].boostunlock[this.layerid]) && player[this.layer].boost[this.layerid].lt(player[this.layer].amtcap)},
            onClick() {
                if (!player[this.layer].boostunlock[this.layerid]) {
                    if (this.requirement()) {
                        player[this.layer].boostunlock[this.layerid] = true
                    }
                }
                else {
                    if (player[this.layer].boost[this.layerid].add(player[this.layer].points).gte(player[this.layer].amtcap)) {
                        player[this.layer].boost[this.layerid] = player[this.layer].amtcap
                    }
                    else {
                        player[this.layer].boost[this.layerid] = player[this.layer].boost[this.layerid].add(player[this.layer].points)
                    }
                    player[this.layer].points = new Decimal(0)
                }
            },
            display() {
                if (!player[this.layer].boostunlock[this.layerid]) {
                    return "<h3>Requires 250 Infinities</h3>"
                }
                else {
                    return "Every upgrade cap in the first 4 rows of A is increased by "+format(this.effect(player[this.layer].boost[this.layerid]).times(100))+"%<br>You have "+format(player[this.layer].boost[this.layerid])+"<br>Insert "+format(player[this.layer].points)+" %"
                }
            },
            effect() {
                let x = player[this.layer].boost[this.layerid]
                let eff = x.pow(1.2)

                if (x.gte(25)) {
                    eff = new Decimal(25).pow(1.2).add(x.sub(25).pow(0.5))
                }
                
                if (!x) {
                    x = new Decimal(1)
                    return x
                }
                return eff
            },
            style() {
                return {
                    width: "250px"
                }
            }
            
        },
        31: {
            layerid: "&",
            title() {
                if (!player[this.layer].boostunlock[this.layerid]) {
                    return "Unlock &"
                }
                else {
                    return "Insert % into &"
                }

            },
            requirement() {
                return player.I.infinities.gte(500)
            },
            canClick() {return player[this.layer].points.gt(0) || (player.I.infinities.gte(this.requirement()) && !player[this.layer].boostunlock[this.layerid]) && player[this.layer].boost[this.layerid].lt(player[this.layer].amtcap)},
            onClick() {
                if (!player[this.layer].boostunlock[this.layerid]) {
                    if (this.requirement()) {
                        player[this.layer].boostunlock[this.layerid] = true
                    }
                }
                else {
                    if (player[this.layer].boost[this.layerid].add(player[this.layer].points).gte(player[this.layer].amtcap)) {
                        player[this.layer].boost[this.layerid] = player[this.layer].amtcap
                    }
                    else {
                        player[this.layer].boost[this.layerid] = player[this.layer].boost[this.layerid].add(player[this.layer].points)
                    }
                    player[this.layer].points = new Decimal(0)
                }
            },
            display() {
                if (!player[this.layer].boostunlock[this.layerid]) {
                    return "<h3>Requires 500 Infinities</h3>"
                }
                else {
                    return "Increase ampersand gain by "+format(this.effect(player[this.layer].boost[this.layerid]).times(100))+"%<br>You have "+format(player[this.layer].boost[this.layerid])+"<br>Insert "+format(player[this.layer].points)+" %"
                }
            },
            effect() {
                let x = player[this.layer].boost[this.layerid]
                let eff = new Decimal(2).pow(x.add(1).log(1.01)).sub(1)


                if (x.gte(10)) {
                    let original = new Decimal(2).pow(new Decimal(10).add(1).log(1.01)).sub(1)
                    eff = original.times(x.add(1).log(1.01))
                }
                if (!x) {
                    x = new Decimal(1)
                    return x
                }
                return eff
            },
            style() {
                return {
                    width: "250px"
                }
            }
            
        },
        41: {
            layerid: "b",
            title() {
                if (!player[this.layer].boostunlock[this.layerid]) {
                    return "Unlock B"
                }
                else {
                    return "Insert % into B"
                }

            },
            requirement() {
                return player.I.infinities.gte(1000)
            },
            canClick() {return player[this.layer].points.gt(0) || (player.I.infinities.gte(this.requirement()) && !player[this.layer].boostunlock[this.layerid]) && player[this.layer].boost[this.layerid].lt(player[this.layer].amtcap)},
            onClick() {
                if (!player[this.layer].boostunlock[this.layerid]) {
                    if (this.requirement()) {
                        player[this.layer].boostunlock[this.layerid] = true
                    }
                }
                else {
                    if (player[this.layer].boost[this.layerid].add(player[this.layer].points).gte(player[this.layer].amtcap)) {
                        player[this.layer].boost[this.layerid] = player[this.layer].amtcap
                    }
                    else {
                        player[this.layer].boost[this.layerid] = player[this.layer].boost[this.layerid].add(player[this.layer].points)
                    }
                    player[this.layer].points = new Decimal(0)
                }
            },
            display() {
                if (!player[this.layer].boostunlock[this.layerid]) {
                    return "<h3>Requires 1000 Infinities</h3>"
                }
                else {
                    return "Every time a B buyable is bought (for the first 500 purchases), increase its effect by "+format(this.effect(player[this.layer].boost[this.layerid]).times(100))+"%<br>You have "+format(player[this.layer].boost[this.layerid])+"<br>Insert "+format(player[this.layer].points)+" %"
                }
            },
            effect() {
                let x = player[this.layer].boost[this.layerid]
                let eff = new Decimal(x).add(1).log(1e10).div(10)
                if (!x) {
                    x = new Decimal(1)
                    return x
                }
                return eff
            },
            style() {
                return {
                    width: "250px"
                }
            }
            
        },
    },
    tabFormat: {
        "Start": {
            content: [
                "main-display",
                "prestige-button",
                "blank",
                ["display-text", () => {
                    return "% effects are capped at "+player["%"].amtcap+" % for each layer<br>(inserting will do nothing but take your %)"
                }],
                "blank",
                "clickables",
                "upgrades",
                "blank",
                ["infobox", "format"],
            ],
    
            unlocked() {return true}
        },
        "Milestones": {
            content: [
                "main-display",
                "blank",
                "milestones",
                "blank",
            ],
    
            unlocked() {return player["%"].total.gte(200)}
        },
    },
})
