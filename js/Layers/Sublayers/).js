addLayer(")", {
    name: ")", // This is optional, only used in a few places, If absent it just uses the layer id.
    symbol: ")", // This appears on the layer's node. Default is the id with the first letter capitalized
    position: 1, // Horizontal position within a row. By default it uses the layer id and sorts in alphabetical order
    startData() { return {
        shown: false,
        unlocked: true,
		points: new Decimal(0),
        energy: new Decimal(0),
        nextBracket: new Decimal(1e9),
        mult: new Decimal(1),
        scboost: new Decimal(0),
        currentbracket: 0,
    }},
    update(diff) {
        if (hasUpgrade(")", 11)) {
            player[this.layer].energy = player[this.layer].energy.add(tmp[this.layer].energygain.times(diff))
        }
    },
    color: "rgb(224, 224, 224)",
    requires() {
        let req = new Decimal(1e100)
        return req
    },
    getResetGain() {
        let gain = new Decimal(1)
        return gain
    },
    getNextAt() {
        let next = new Decimal(1e100).times(new Decimal(1e25).pow(player[")"].total))
        return next
    },
    energygain() {
        let e = new Decimal(player[this.layer].total)

        e = e.times(player[")"].mult)

        if (player[")"].currentbracket == 1) e = e.pow(2)
        if (player[this.layer].energy.gte(tmp[this.layer].cap)) {
            e = e.div(tmp[this.layer].capeffect)
        }

        if (hasChallenge(")", 11)) e = e.times(challengeEffect(")", 11))
        if (hasChallenge(")", 12)) e = e.times(challengeEffect(")", 12))
        if (hasChallenge(")", 13)) e = e.times(challengeEffect(")", 13))




        if (player[")"].currentbracket == 2) e = new Decimal(0)



        return e
    },
    cap() {
        let c = new Decimal(10)

        c = c.add(player[")"].scboost)
        if (hasChallenge(")", 13)) c = c.times(challengeEffect(")", 13))

        return c
    },
    capeffect() {
        let e = player[")"].energy.div(tmp[this.layer].cap)

        if (hasUpgrade(")", 14)) e = e.div(5)
        if (hasUpgrade(")", 15)) e = e.div(15)
        if (hasUpgrade(")", 16)) e = e.div(25) 


        e = e.max(1)

        return e
    },
    effect() {
        let c = new Decimal(player[")"].energy.add(1)).log(2).pow(12).max(1)

        if (player[")"].currentbracket == 1) c = new Decimal(1)
        if (player[")"].currentbracket == 2) c = c.pow(2)
        return c


    },
        
    
    // Can be a function that takes requirement increases into account
    resource: ")", // Name of prestige currency
    baseResource: "C", // Name of resource prestige is based on
    baseAmount() {return player.C.points}, // Get the current amount of baseResource
    type: "static", // normal: cost to gain currency depends on amount gained. static: cost depends on how much you already have
    exponent: 0.1, // Prestige currency exponent
    gainMult() { // Calculate the multiplier for main currency from bonuses
        mult = new Decimal(1)
        return mult
    },
    reachedinf() {
        if (player[this.layer].points.gte(1.79e308)) {
            player[this.layer].points = new Decimal(1.79e308)
            player[this.layer].reachInf = true
        }
        else {
            player[this.layer].reachInf = false
        }
    },
    gainExp() { // Calculate the exponent on main currency from bonuses
        return new Decimal(1)
    },
    onPrestige() {

    },
    passiveGeneration() {
        let pg = new Decimal(0)

        return pg
    },
    autoUpgrade() {
        return false
    },
    /*effectDescription() {
        return ""
    },*/
    branches: ["C"],
    row: 2, // Row the layer is in on the tree (0 is the first row)
    hotkeys: [
        {key: "d", description: "D: Reset for D", onPress(){if (canReset(this.layer)) doReset(this.layer)}},
    ],
    gameview() {
        return 0
    },
    layerShown(){
        if (hasChallenge("C", 16)) {
            player[this.layer].shown = true
        }
        return player[this.layer].shown && player.gameview.includes(this.gameview())
    }, 
    doReset(reset) {
        if (layers[reset].row <= this.row) return 

        let keep = []

        player[")"].currentbracket = ")"


        layerDataReset(this.layer, keep)
    
    },
    upgrades: {
        11: {
            title: ") can only get you so far",
            description: "Generate ) energy based on )",
            cost: new Decimal(1),
            unlocked() {return hasUpgrade("C", 11)},
        },
        12: {
            title: "Sacrifical",
            description: "Sacrifice is 2x more powerful",
            cost: new Decimal(100),

            currencyLayer: ")",
            currencyInternalName: "energy",
            currencyDisplayName() {return ") Energy"},
            unlocked() {return hasUpgrade(")", 11)}
        },
        13: {
            title: "Sacrifical II",
            description: "Better sacrififce multiplier formula",
            cost: new Decimal(5000),

            currencyLayer: ")",
            currencyInternalName: "energy",
            currencyDisplayName() {return ") Energy"},
            unlocked() {return hasUpgrade(")", 12)}
        },
        14: {
            title: "Softercap",
            description: "/5 Softcap",
            cost: new Decimal(10000),

            currencyLayer: ")",
            currencyInternalName: "energy",
            currencyDisplayName() {return ") Energy"},
            unlocked() {return hasUpgrade(")", 13)}
        },
        15: {
            title: "Softestcap",
            description: "/15 Softcap",
            cost: new Decimal(50000),

            currencyLayer: ")",
            currencyInternalName: "energy",
            currencyDisplayName() {return ") Energy"},
            unlocked() {return hasUpgrade(")", 14)}
        },
        16: {
            title: "The next bracket",
            description: "/25 Softcap",
            cost: new Decimal(2e8),

            currencyLayer: ")",
            currencyInternalName: "energy",
            currencyDisplayName() {return ") Energy"},
            unlocked() {return hasUpgrade(")", 15)}
        },
    },
    challenges: {
        11: {
            name: ") Challenge 1",
            challengeDescription() { 
                let x
                if (inChallenge(this.layer, this.id)) {
                    x = "You cant buy upgrades, LP is capped at 1e10. ) energy boosts LP by 10^x but is applied over time<br>Currently: "+format(new Decimal(10).pow(player[")"].energy).min("1.79e308"))+" ^ "+format(Math.min(player[this.layer].resetTime/1000, 1))+" = "+format(new Decimal(10).pow(player[")"].energy).pow(Math.min(player[this.layer].resetTime/1000, 1)).min("1.79e308"))+"x"
                }
                else {
                    x = "You cant buy upgrades, LP is capped at 1e10. ) energy boosts LP by 10^x but is applied over time"
                }
                return x
            },
            goalDescription() {
                return "Get 1e40 LP"
            },
            canComplete(){
                return player.points.gte(1e40)
            },
            unlocked() { 
                return (player[")"].energy.gte(1)) 
            },
            rewardEffect() {
                return player[")"].energy.pow(25).add(1).log(2).add(1)
            },
            inChallengeEffect() {
                return new Decimal(4)
            },
            currencyDisplayName: "points",
            completionLimit: 1,
            rewardDescription() {
                let x = "Boost ) energy gain based on itself<br>Currently: "+format(this.rewardEffect())+'x'
                return x
            },
            onEnter() {
                player.canBuy.upg = false
            },
            onExit() {
                player.canBuy.upg = true
            }
        },
        12: {
            name: ") Challenge 2",
            challengeDescription() { 
                let x = "LP is log1.1(x), ) energy C effect boosts LP"
                return x
            },
            goalDescription() {
                return "Get 1e21 LP"
            },
            canComplete(){
                return player.points.gte(1e21)
            },
            unlocked() { 
                return (hasChallenge(")", 11)) 
            },
            rewardEffect() {
                return player[")"].energy.pow(100).add(1).log(2).add(1)
            },
            inChallengeEffect() {
                return new Decimal(4)
            },
            currencyDisplayName: "points",
            completionLimit: 1,
            rewardDescription() {
                let x = "Boost ) energy gain based on itself<br>Currently: "+format(this.rewardEffect())+'x'
                return x
            },
        },
        13: {
            name: ") Challenge 3",
            challengeDescription() { 
                let x = "LP gain is C effect"
                return x
            },
            goalDescription() {
                return "Get 25 Atoms"
            },
            canComplete(){
                return player.A.atoms.gte(25)
            },
            unlocked() { 
                return (hasChallenge(")", 12)) 
            },
            rewardEffect() {
                return player[")"].energy.pow(250).add(1).log(2).add(1)
            },
            inChallengeEffect() {
                return new Decimal(4)
            },
            currencyDisplayName: "points",
            completionLimit: 1,
            rewardDescription() {
                let x = "Boost ) energy gain AND softcap start based on ) energy<br>Currently: "+format(this.rewardEffect())+'x'
                return x
            },
        },
    },
    bars: {
        e: {
            direction: RIGHT,
            width: 500,
            height: 50,
            display() {try{return "Next bracket: "+format(player[")"].energy)+"/"+format(player[")"].nextBracket)} catch{return "Please wait..."}},
            progress() { return player[")"].energy.add(1).log(10).div(player[")"].nextBracket.log(10)) },
            fillStyle() {
                return {"background": "grey"}
            }
        },
    },
    bracket() {
        if (player[")"].currentbracket == 0) {
            player[")"].nextBracket = new Decimal(1e9)
        }
        if (player[")"].nextBracket.eq(1e9)) {
            if (player[")"].energy.gte(1e9)) {
                player[")"].nextBracket = new Decimal(1e22)
            }
        }
        if (player[")"].nextBracket.eq(1e22)) {
            if (player[")"].energy.gte(1e22)) {
                player[")"].nextBracket = new Decimal("(e^1e100) 1000")
            }
        }
    },
    prestigegainsoftcap() {
        let x = player[")"].energy


        let g = x.pow(1.01).div(player[")"].scboost.max(1))

        if (hasUpgrade(")", 12)) g = g.times(2)
        g = g.times(player.E.highestescompletion.pow(0.1).max(1))
        return g
    },
    prestigegainmult() {
        let e = new Decimal(0.9)

        if (hasUpgrade(")", 13)) e = new Decimal(0.8)

        let x = player[")"].energy


        let m = x.pow(0.2)
        if (hasUpgrade(")", 12)) m = m.times(2)


        m = m.times(player.E.highestescompletion.pow(0.1).max(1))
        m = m.div(player[")"].mult.pow(e)).max(1)


        
        
        return m
    },
    clickables: {
        11: {
            title: "Sacrifice",
            canClick() {return true},
            onClick() {
                if (tmp[")"].energygain.eq(0)) {
                    player[")"].mult = new Decimal(1)
                }

                if (tmp[")"].prestigegainsoftcap.gt(0)) {
                    player[")"].mult = player[")"].mult.times(tmp[")"].prestigegainmult)
                    player[")"].scboost = player[")"].scboost.add(tmp[")"].prestigegainsoftcap)
                    if (!hasUpgrade("&", 103)) {
                        player[")"].energy = new Decimal(0)
                    }
                }
            
            },
            display() {
                return "Sacrifice your ) energy for a +"+format(tmp[")"].prestigegainsoftcap)+" softcap start and a "+format(tmp[")"].prestigegainmult)+"x multiplier to ) gain<br> "+(hasUpgrade("&",103) ? "(AUTOMATED)" : "")
            },
            onHold() {
            },
            unlocked() {
                return hasUpgrade(")", 11)
            },
            style() {
                return {
                    width: "200px"
                }
            }
            
        },
        12: {
            title: "Bracket",
            canClick() {return true},
            onClick() {
                let x = player[")"]
                if (x.currentbracket == 0 && x.nextBracket.gt(1e9)) {
                    x.currentbracket = 1
                }
                else if (x.currentbracket == 1 && x.nextBracket.gt(1e22)) {
                    x.currentbracket = 2
                }
                else if (x.currentbracket == 2 && x.nextBracket.eq("(e^1e100) 10000")) {
                    x.currentbracket = 0
                }
                else {
                    x.currentbracket = 0
                }
            },
            display() {
                if (player[")"].currentbracket == 0) {
                    return "<h2>)"
                }
                else if (player[")"].currentbracket == 1) {
                    return "<h2>]"
                }
                else if (player[")"].currentbracket == 2) {
                    return "<h2>}"
                }
            },
            unlocked() {
                return hasUpgrade("D", 11)
            }
            
        },
    },
    tabFormat: {
        "Main": {
            content: [
                "main-display",
                "prestige-button",
                "blank",
                ["display-text", function() { 
                    return 'You have <h2 style="color: white; text-shadow: 0px 0px 10px white; display: inline;">' + format(player[this.layer].energy, 2) + '</h2><span> ) energy</span><br>You are earning <h2 style="color: white; text-shadow: 0px 0px 10px white; display: inline;">' + format(tmp[this.layer].energygain, 2) + '</h2><span> ) energy per second '+(player[this.layer].energy.gt(tmp[")"].cap) ? "/"+format(tmp[")"].capeffect)+" softcap" : "")
                }],
                ["display-text", function() { 
                    return ') energy is boosting C by <h2 style="color: white; text-shadow: 0px 0px 10px white; display: inline;">x' + format(layerEffect(")"), 2) + '</h2><span></span><br>'
                }],
                "blank",
                ["clickable",11],
                "blank",
                "upgrades",
                "blank",
            ],
    
            unlocked() {return true}
        },
        "Bracket": {
            content: [
                "main-display",
                "prestige-button",
                "blank",
                ["clickable", 12],
                ["display-text", function() { 
                    if (player[")"].currentbracket == 1) {
                        return "EFFECT:<h5>Energy gain is squared<br>But C effect is 1x"
                    }
                    if (player[")"].currentbracket == 2) {
                        return "EFFECT:<h5>C effect is ^2<br>But energy gain is 0"
                    }
                }],
                "blank",
                ["display-text", function() { 
                    return 'You have <h2 style="color: white; text-shadow: 0px 0px 10px white; display: inline;">' + format(player[this.layer].energy, 2) + '</h2><span> ) energy</span><br>You are earning <h2 style="color: white; text-shadow: 0px 0px 10px white; display: inline;">' + format(tmp[this.layer].energygain, 2) + '</h2><span> ) energy per second '+(player[this.layer].energy.gt(tmp[")"].cap) ? "/"+format(tmp[")"].capeffect)+" softcap" : "")
                }],
                ["display-text", function() { 
                    return ') energy is boosting C by <h2 style="color: white; text-shadow: 0px 0px 10px white; display: inline;">x' + format(layerEffect(")"), 2) + '</h2><span></span><br>'
                }],
                "blank",
                ["bar", "e"],
                "blank",
            ],
    
            unlocked() {return true}
        },
        "Challenges": {
            content: [
                "main-display",
                "prestige-button",
                "blank",
                "blank",
                "challenges",
                "blank",
            ],
    
            unlocked() {return true}
        },
    },

})
