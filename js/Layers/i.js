addLayer("I", {
    name: "I", // This is optional, only used in a few places, If absent it just uses the layer id.
    symbol: "I", // This appears on the layer's node. Default is the id with the first letter capitalized
    position: 0, // Horizontal position within a row. By default it uses the layer id and sorts in alphabetical order
    startData() { return {
        unlocked: true,
		points: new Decimal(0),
        infgain: new Decimal(1),
        infinities: new Decimal(0),

        infinitytime: 0,
        treepoints: new Decimal(0),
        treefinities: new Decimal(0),

        tpgain: new Decimal(1),
        tfgain: new Decimal(1),
        itmult: 1,

        enchanted: {
            time: new Decimal(0),
            compressed: new Decimal(0),
            infinity: new Decimal(0),
        },

        totalenchanted: {
            time: new Decimal(0),
            compressed: new Decimal(0),
            infinity: new Decimal(0),
        },

        feature: {
            a: false,
            b: false,
            c: false,
            d: false,
            e: false,
            f: false,
            g: false, 
            h: false, 
        }
    }},
    color: "rgb(255, 255, 255)",
    milestonePopups: true,
    requires() {
        let req = new Decimal(1.79e308)
        return req
    },
    autoUpgrade() {
        return false
    }, 
    // Can be a function that takes requirement increases into account
    resource: "I", // Name of prestige currency
    baseResource: "LP", // Name of resource prestige is based on
    baseAmount() {return player.points}, // Get the current amount of baseResource
    type: "normal", // normal: cost to gain currency depends on amount gained. static: cost depends on how much you already have
    branches: ["H"],
    exponent() {
        let exp = new Decimal(2)
        return exp
    }, // Prestige currency exponent
    gainMult() { // Calculate the multiplier for main currency from bonuses
        mult = new Decimal(1)
        mult = mult.times(buyableEffect("I", 12))
        if (hasUpgrade("I", 153)) mult = mult.times(5)
        if (hasChallenge("I", 15)) mult = mult.times(challenge("I", 15).infinitypoint)
        return mult
    },
    gainExp() { // Calculate the exponent on main currency from bonuses
        let exp = new Decimal(1)


        return exp
    },
    infinitygain() {
        let i = new Decimal(1)
        
        i = i.times(buyableEffect("I", 11))
        if (hasUpgrade("I", 25)) i = i.times(3)
        i = i.times(new Decimal(player["%"] ? new Decimal(player["%"].effect.i).add(1) : 1))
        if (hasUpgrade("I", 152)) i = i.times(5)
        if (inChallenge("I", 11) && !inChallenge("I", 15) && hasMilestone("I", 3)) i = i.times(1500)
        if (hasChallenge("I", 15)) i = i.times(challenge("I", 15).infinity)



        player.I.infgain = i
    },
    onPrestige(gain) {
        if (!hasChallenge("I", 11)) {
            if (hasUpgrade("$", 16)) {
                let ind = player.$.upgrades.indexOf(16)
                if (ind != -1) {
                    player.$.upgrades.splice(ind, 1)
                    player.$.points = player.$.points.add(2)
                }
            }

            player["&"].points = new Decimal(0)
            player["&"].upgrades = []
        }

        setBuyableAmount("B", 11, new Decimal(0))
        setBuyableAmount("B", 12, new Decimal(0))


        if (hasMilestone("$", 1)) {
            player["$"].points =player["$"].points.add(player.I.infinities.div(100).min(1))
        }


        player.I.infinities = player.I.infinities.add(player.I.infgain)

        if (hasMilestone("I", 2)) {
            player.I.infinitytime += player.I.resetTime * player.I.itmult
            player.I.treepoints = player.I.treepoints.add(player.I.tpgain)
            player.I.treefinities = player.I.treefinities.add(player.I.tfgain)
        }

    },
    doReset(reset) {
        if (layers[reset].row <= this.row) return 

        let keep = ["features"]


        layerDataReset(this.layer, keep)

    },
    prestigeButtonText() {
        try {
            if (!player.brokeninf) {
                return `${player[this.layer].points.lt(1e3) ? (tmp[this.layer].resetDescription !== undefined ? tmp[this.layer].resetDescription : "Reset for ") : ""}+<b>${formatWhole(tmp[this.layer].resetGain)}</b> ${tmp[this.layer].resource}`
            }
            else {
                return `${player[this.layer].points.lt(1e3) ? (tmp[this.layer].resetDescription !== undefined ? tmp[this.layer].resetDescription : "Reset for ") : ""}+<b>${formatWhole(tmp[this.layer].resetGain)}</b> ${tmp[this.layer].resource} ${tmp[this.layer].resetGain.lt(100) && player[this.layer].points.lt(1e3) ? `<br><br>Next at ${(tmp[this.layer].roundUpCost ? formatWhole(tmp[this.layer].nextAt) : format(tmp[this.layer].nextAt))} ${tmp[this.layer].baseResource}` : ""}`
            }
        }
        catch {
            return "Please wait..."
        }
    },
    passiveGeneration() {
        let pg  = new Decimal(0)
        function cangenerate() {
            let cangen = true


            return cangen
        }

        if (hasUpgrade("I", 181)) pg = new Decimal(0.1)
        if (!cangenerate()) {
            pg = new Decimal(0)
        }
        return pg
    },
    update(diff) {
        let pg = new Decimal(0)

        if (hasUpgrade("I", 191)) pg = new Decimal(0.1)
        player.I.infinities = player.I.infinities.add(player.I.infgain.times(pg).times(diff))
    },
    row: 9, // Row the layer is in on the tree (0 is the first row)
    hotkeys: [
        {key: "i", description: "I: Reset for I", onPress(){if (canReset(this.layer)) doReset(this.layer)}},
    ],
    gameview() {
        return 0
    },
    layerShown(){if (player.points.gte(1.79e308)) {
        player[this.layer].shown = true
    }
    return player[this.layer].shown && player.gameview.includes(this.gameview())},
    infoboxes: {
        start: {
            title: "Infinity",
            body: "Infinity resets everything below it, even getting rid of the $ upgrades for & and resetting it",
        },
    },  
    effect() {
        let effect = player.H.total.add(1).log(10).div(25).add(1)

        return effect
    },
    effectDescription() {
        let x = ""
        return x
    },
    inftree() {
        let it = 1

        if (player.points.gte(1.79e308)) {it = it * 1.5}
        if (hasUpgrade("I", 163)) {it = it * 10}
        if (hasUpgrade("I", 162)) {it = it * 15}
        if (hasUpgrade("I", 161)) {it = it * 16}
        if (hasUpgrade("I", 164)) {it = it * upgradeEffect("I", 164)}
        player.I.itmult = it * player.gameSpeed




        let tp = new Decimal(1)
        if (hasUpgrade("I", 141)) tp = tp.times(upgradeEffect("I", 141))
        if (hasChallenge("I", 14)) tp = tp.times(challengeEffect("I", 14))
        player.I.tpgain = tp.floor()




        let tf = new Decimal(1)
        if (hasUpgrade("I", 142)) tf = tf.times(upgradeEffect("I", 142))
        if (hasChallenge("I", 14)) tf = tf.times(challengeEffect("I", 14))
        player.I.tfgain = tf.floor()
    },
    upgrades: {
        11: {
            title: "Interdimensional",
            description: "10x LP-H gain",
            cost: new Decimal(1),
            unlocked() {return true},
        },
        12: {
            title: "Synergy Infinity",
            description: "Infinites boost LP",
            cost: new Decimal(1),
            effect() {
                let eff = player.I.infinities.pow(1.05)


                if (player.I.infinities.gte(1000)) {
                    eff = new Decimal(1000).pow(1.05).add(player.I.infinities.sub(970).pow(new Decimal(1.03)))
                }


                if (eff.gte(this.effectCap())) {
                    return this.effectCap()
                }
                else {
                    return eff
                }
            },
            effectDisplay() {
                if (this.effect().gte(this.effectCap())) {
                    return format(upgradeEffect(this.layer, this.id))+"x (CAPPED)"
                }
                else {
                    return format(upgradeEffect(this.layer, this.id))+"x"
                }
            },
            effectCap() {
                return new Decimal(1e15)
            },
            unlocked() {return hasUpgrade("I", 11)},
        },
        13: {
            title: "Synergy Point",
            description() {return "Total Infinity Points boost A-H "},
            cost: new Decimal(1),
            effect() {
                let eff = new Decimal(1.01).pow(player.I.total.add(1)).log(10)


                

                if (eff.gte(this.effectCap())) {
                    return this.effectCap()
                }
                else {
                    return eff
                }
            },
            effectCap() {
                return new Decimal(1000)
            },
            effectDisplay() {
                if (this.effect().gte(this.effectCap())) {
                    return format(upgradeEffect(this.layer, this.id))+"x (CAPPED)"
                }
                else {
                    return format(upgradeEffect(this.layer, this.id))+"x"
                }
            },
            unlocked() {return hasUpgrade("I", 12)},
        },
        14: {
            title: "Infinity Factory",
            description: "25x Product AND +10% passive generation for A, B, C, D and H. B passive generation cap is raised to infinities",
            cost: new Decimal(1),
            unlocked() {return hasUpgrade("I", 13)},
        },
        15: {
            title: "Amperfinity",
            description: "x1e180 & gain",
            cost: new Decimal(1),
            unlocked() {return hasUpgrade("I", 14)},
        },
        16: {
            title: "Infinite Relationship",
            description() {return "LP-H boosts LP"},
            cost: new Decimal(1),
            effect() {
                let eff = (player.points.add(1).times(player.A.total.add(1)).times(player.B.total.add(1)).times(player.C.total.add(1)).times(player.D.total.add(1)).times(player.E.total.add(1)).times(player.F.product.add(1)).times(player.G.gps.add(1)).times(player.H.points.add(1))).pow(0.05)
                return eff
            },
            effectDisplay() {
                if (this.effect().gte(this.effectCap())) {
                    return format(upgradeEffect(this.layer, this.id))+"x (CAPPED)"
                }
                else {
                    return format(upgradeEffect(this.layer, this.id))+"x"
                }
            },
            effectCap() {
                return new Decimal(1.79e308)
            },
            unlocked() {return hasUpgrade("I", 15)},
        },
        21: {
            title: "InfBuyable",
            description: "Unlock Infinity Buyables",
            cost: new Decimal(0),
            unlocked() {return hasUpgrade("I", 16)},
        },
        22: {
            title: "Perpetual Infinity",
            description() {return "Perpetual Energy is always shown and generate 10% of your energy if points are over 1e100 AND you have atleast 1 I in total (does not work inside challenges)"},
            cost: new Decimal(1),
            unlocked() {return hasUpgrade("I", 21)},
        },
        23: {
            title: "Static Infinity",
            description() {return "1e15x LP-G"},
            cost: new Decimal(1),
            unlocked() {return hasUpgrade("I", 22)},
        },
        24: {
            title: "Cost Increase Infinity",
            description() {return "1e60x &"},
            cost: new Decimal(2),
            unlocked() {return hasUpgrade("I", 23)},
        },
        25: {
            title: "Doublfinity",
            description() {return "3x Infinity gain"},
            cost: new Decimal(5),
            unlocked() {return hasUpgrade("I", 24)},
        },
        26: {
            title: "Factorinfinity",
            description() {return "1e30x LP"},
            cost: new Decimal(10),
            unlocked() {return hasUpgrade("I", 25)},
        },






        101: {
            title: "The Tree",
            description() {return "Begin"},
            cost: new Decimal(0),
            branches: [],
            unlocked() {return hasMilestone("I",2)},
        },
        111: {
            title: "Time",
            branches: [101],
            fullDisplay() {
                let c = ""
                let l = []  
                if (!this.cost.t.eq(0)) {
                    l.push(this.cost.t+" Time")
                }
                if (!this.cost.c.eq(0)) {
                    l.push(this.cost.c+" Compressed")
                }
                if (!this.cost.i.eq(0)) {
                    l.push(this.cost.i+" Infinity")
                }

                c = l.join(",<br>")

                if (!c) {
                    c = "None"
                }
                return `<h3>`+this.title+`</h3>
                <br>
                <span>`+this.desc()+``+(this.effectDisplay ? "<br>Currently: "+this.effectDisplay() : "")+`
                <br>
                <br>
                Cost: `+c+`
                <br>`
            },
            desc() {
                return "Boost LP based on I reset time"
            },
            effectCap() {
                let cap = new Decimal(1e10)
                return cap
            },
            effect() {
                let cap = this.effectCap()
                let eff = new Decimal(10).pow(new Decimal(player.I.resetTime).div(3600))

                eff = eff.pow(new Decimal(1).div(eff.add(1).log(10).div(cap.log(10))))


                if (eff.gte(cap)) {
                    return cap
                }
                else {
                    return eff
                }
            },
            effectDisplay() {
                if (this.effect().gte(this.effectCap())) {
                    return format(upgradeEffect(this.layer, this.id))+"x (CAPPED)"
                }
                else {
                    return format(upgradeEffect(this.layer, this.id))+"x"
                }
            },
            required: 101,
            cost: {
                t: new Decimal(2),
                c: new Decimal(0),
                i: new Decimal(0)
            },
            canAfford() {
                let u
                
                if (typeof this.required == "function") {
                    u = this.required
                }
                else if (typeof this.required == "number") {
                    u = () => {
                        return hasUpgrade("I", this.required)
                    }
                }
                else if (typeof this.required == "object") {
                    u = () => {
                        let x = 0
                        for (i in this.required) {
                            if (hasUpgrade("I", this.required[i])) {
                                x++;
                            }
                        }

                        if (x == this.required.length) {
                            return true
                        }
                        else {
                            return false
                        }
                    }


                }



                let c = {}
                c.t = this.cost.t || new Decimal(0)
                c.c = this.cost.c || new Decimal(0)
                c.i = this.cost.i || new Decimal(0)

                if (player.I.enchanted.time.gte(c.t) && player.I.enchanted.compressed.gte(c.c) && player.I.enchanted.infinity.gte(c.i) && u()){
                    return true
                }
                else {
                    return false
                }

            },
            pay() {
                if (!this.cost.t.eq(0)) {
                    player.I.enchanted.time = player.I.enchanted.time.sub(this.cost.t)
                }
                if (!this.cost.c.eq(0)) {
                    player.I.enchanted.compressed = player.I.enchanted.compressed.sub(this.cost.c)
                }
                if (!this.cost.i.eq(0)) {
                    player.I.enchanted.infinity = player.I.enchanted.infinity.sub(this.cost.i)
                }
            },
            unlocked() {return hasMilestone("I",2)},
        },
        112: {
            title: "Compression",
            branches: [101],
            fullDisplay() {
                let c = ""
                let l = []  
                if (!this.cost.t.eq(0)) {
                    l.push(this.cost.t+" Time")
                }
                if (!this.cost.c.eq(0)) {
                    l.push(this.cost.c+" Compressed")
                }
                if (!this.cost.i.eq(0)) {
                    l.push(this.cost.i+" Infinity")
                }

                c = l.join(",<br>")

                if (!c) {
                    c = "None"
                }
                return `<h3>`+this.title+`</h3>
                <br>
                <span>`+this.desc()+``+(this.effectDisplay ? "<br>Currently: "+this.effectDisplay() : "")+`
                <br>
                <br>
                Cost: `+c+`
                <br>`
            },
            desc() {
                return "Boost LP based on infinities"
            },
            effectCap() {
                let cap = new Decimal(1e7)
                return cap
            },
            effect() {
                let cap = this.effectCap()
                let eff = new Decimal(1.001).pow(player.I.infinities)


                if (eff.gte(cap)) {
                    return cap
                }
                else {
                    return eff
                }
            },
            effectDisplay() {
                if (this.effect().gte(this.effectCap())) {
                    return format(upgradeEffect(this.layer, this.id))+"x (CAPPED)"
                }
                else {
                    return format(upgradeEffect(this.layer, this.id))+"x"
                }
            },
            required: 101,
            cost: {
                t: new Decimal(0),
                c: new Decimal(1),
                i: new Decimal(0)
            },
            canAfford() {
                let u
                
                if (typeof this.required == "function") {
                    u = this.required
                }
                else if (typeof this.required == "number") {
                    u = () => {
                        return hasUpgrade("I", this.required)
                    }
                }
                else if (typeof this.required == "object") {
                    u = () => {
                        let x = 0
                        for (i in this.required) {
                            if (hasUpgrade("I", this.required[i])) {
                                x++;
                            }
                        }

                        if (x == this.required.length) {
                            return true
                        }
                        else {
                            return false
                        }
                    }


                }



                let c = {}
                c.t = this.cost.t || new Decimal(0)
                c.c = this.cost.c || new Decimal(0)
                c.i = this.cost.i || new Decimal(0)

                if (player.I.enchanted.time.gte(c.t) && player.I.enchanted.compressed.gte(c.c) && player.I.enchanted.infinity.gte(c.i) && u()){
                    return true
                }
                else {
                    return false
                }

            },
            pay() {
                if (!this.cost.t.eq(0)) {
                    player.I.enchanted.time = player.I.enchanted.time.sub(this.cost.t)
                }
                if (!this.cost.c.eq(0)) {
                    player.I.enchanted.compressed = player.I.enchanted.compressed.sub(this.cost.c)
                }
                if (!this.cost.i.eq(0)) {
                    player.I.enchanted.infinity = player.I.enchanted.infinity.sub(this.cost.i)
                }
            },
            unlocked() {return hasMilestone("I",2)},
        },
        113: {
            title: "Infinity * 2",
            branches: [101],
            fullDisplay() {
                let c = ""
                let l = []  
                if (!this.cost.t.eq(0)) {
                    l.push(this.cost.t+" Time")
                }
                if (!this.cost.c.eq(0)) {
                    l.push(this.cost.c+" Compressed")
                }
                if (!this.cost.i.eq(0)) {
                    l.push(this.cost.i+" Infinity")
                }

                c = l.join(",<br>")

                if (!c) {
                    c = "None"
                }
                return `<h3>`+this.title+`</h3>
                <br>
                <span>`+this.desc()+``+(this.effectDisplay ? "<br>Currently: "+this.effectDisplay() : "")+`
                <br>
                <br>
                Cost: `+c+`
                <br>`
            },
            desc() {
                return "Boost LP based on infinity points"
            },
            effectCap() {
                let cap = new Decimal(1e7)
                return cap
            },
            effect() {
                let cap = this.effectCap()
                let eff = new Decimal(5).pow(player.I.points).pow(0.1)


                if (eff.gte(cap)) {
                    return cap
                }
                else {
                    return eff
                }
            },
            effectDisplay() {
                if (this.effect().gte(this.effectCap())) {
                    return format(upgradeEffect(this.layer, this.id))+"x (CAPPED)"
                }
                else {
                    return format(upgradeEffect(this.layer, this.id))+"x"
                }
            },
            required: 101,
            cost: {
                t: new Decimal(0),
                c: new Decimal(0),
                i: new Decimal(1),
            },
            canAfford() {
                let u
                
                if (typeof this.required == "function") {
                    u = this.required
                }
                else if (typeof this.required == "number") {
                    u = () => {
                        return hasUpgrade("I", this.required)
                    }
                }
                else if (typeof this.required == "object") {
                    u = () => {
                        let x = 0
                        for (i in this.required) {
                            if (hasUpgrade("I", this.required[i])) {
                                x++;
                            }
                        }

                        if (x == this.required.length) {
                            return true
                        }
                        else {
                            return false
                        }
                    }


                }



                let c = {}
                c.t = this.cost.t || new Decimal(0)
                c.c = this.cost.c || new Decimal(0)
                c.i = this.cost.i || new Decimal(0)

                if (player.I.enchanted.time.gte(c.t) && player.I.enchanted.compressed.gte(c.c) && player.I.enchanted.infinity.gte(c.i) && u()){
                    return true
                }
                else {
                    return false
                }

            },
            pay() {
                if (!this.cost.t.eq(0)) {
                    player.I.enchanted.time = player.I.enchanted.time.sub(this.cost.t)
                }
                if (!this.cost.c.eq(0)) {
                    player.I.enchanted.compressed = player.I.enchanted.compressed.sub(this.cost.c)
                }
                if (!this.cost.i.eq(0)) {
                    player.I.enchanted.infinity = player.I.enchanted.infinity.sub(this.cost.i)
                }
            },
            unlocked() {return hasMilestone("I",2)},
        },
        121: {
            title: "Decade",
            branches: [111],
            fullDisplay() {
                let c = ""
                let l = []  
                if (!this.cost.t.eq(0)) {
                    l.push(this.cost.t+" Time")
                }
                if (!this.cost.c.eq(0)) {
                    l.push(this.cost.c+" Compressed")
                }
                if (!this.cost.i.eq(0)) {
                    l.push(this.cost.i+" Infinity")
                }

                c = l.join(",<br>")

                if (!c) {
                    c = "None"
                }
                return `<h3>`+this.title+`</h3>
                <br>
                <span>`+this.desc()+``+(this.effectDisplay ? "<br>Currently: "+this.effectDisplay() : "")+`
                <br>
                <br>
                Cost: `+c+`
                <br>`
            },
            desc() {
                return "Boost A-E based on Infinity Time"
            },
            effectCap() {
                let cap = new Decimal(1e7)
                return cap
            },
            effect() {
                let cap = this.effectCap()
                let eff = new Decimal(1.1).pow(player.I.infinitytime)


                if (eff.gte(cap)) {
                    return cap
                }
                else {
                    return eff
                }
            },
            effectDisplay() {
                if (this.effect().gte(this.effectCap())) {
                    return format(upgradeEffect(this.layer, this.id))+"x (CAPPED)"
                }
                else {
                    return format(upgradeEffect(this.layer, this.id))+"x"
                }
            },
            required: 111,
            cost: {
                t: new Decimal(3),
                c: new Decimal(0),
                i: new Decimal(0),
            },
            canAfford() {
                let u
                
                if (typeof this.required == "function") {
                    u = this.required
                }
                else if (typeof this.required == "number") {
                    u = () => {
                        return hasUpgrade("I", this.required)
                    }
                }
                else if (typeof this.required == "object") {
                    u = () => {
                        let x = 0
                        for (i in this.required) {
                            if (hasUpgrade("I", this.required[i])) {
                                x++;
                            }
                        }

                        if (x == this.required.length) {
                            return true
                        }
                        else {
                            return false
                        }
                    }


                }



                let c = {}
                c.t = this.cost.t || new Decimal(0)
                c.c = this.cost.c || new Decimal(0)
                c.i = this.cost.i || new Decimal(0)

                if (player.I.enchanted.time.gte(c.t) && player.I.enchanted.compressed.gte(c.c) && player.I.enchanted.infinity.gte(c.i) && u()){
                    return true
                }
                else {
                    return false
                }

            },
            pay() {
                if (!this.cost.t.eq(0)) {
                    player.I.enchanted.time = player.I.enchanted.time.sub(this.cost.t)
                }
                if (!this.cost.c.eq(0)) {
                    player.I.enchanted.compressed = player.I.enchanted.compressed.sub(this.cost.c)
                }
                if (!this.cost.i.eq(0)) {
                    player.I.enchanted.infinity = player.I.enchanted.infinity.sub(this.cost.i)
                }
            },
            unlocked() {return hasMilestone("I",2)},
        },
        122: {
            title: "Production Compaction",
            branches: [112],
            fullDisplay() {
                let c = ""
                let l = []  
                if (!this.cost.t.eq(0)) {
                    l.push(this.cost.t+" Time")
                }
                if (!this.cost.c.eq(0)) {
                    l.push(this.cost.c+" Compressed")
                }
                if (!this.cost.i.eq(0)) {
                    l.push(this.cost.i+" Infinity")
                }

                c = l.join(",<br>")

                if (!c) {
                    c = "None"
                }
                return `<h3>`+this.title+`</h3>
                <br>
                <span>`+this.desc()+``+(this.effectDisplay ? "<br>Currently: "+this.effectDisplay() : "")+`
                <br>
                <br>
                Cost: `+c+`
                <br>`
            },
            desc() {
                return "Boost Factory AND Generator base based on infinities"
            },
            effectCap() {
                let cap = new Decimal(1e5)
                return cap
            },
            effect() {
                let cap = this.effectCap()
                let eff = new Decimal(10).pow(new Decimal(1.00003).pow(player.I.infinities))


                if (eff.gte(cap)) {
                    return cap
                }
                else {
                    return eff
                }
            },
            effectDisplay() {
                if (this.effect().gte(this.effectCap())) {
                    return format(upgradeEffect(this.layer, this.id))+"x (CAPPED)"
                }
                else {
                    return format(upgradeEffect(this.layer, this.id))+"x"
                }
            },
            required: 112,
            cost: {
                t: new Decimal(0),
                c: new Decimal(1),
                i: new Decimal(0)
            },
            canAfford() {
                let u
                
                if (typeof this.required == "function") {
                    u = this.required
                }
                else if (typeof this.required == "number") {
                    u = () => {
                        return hasUpgrade("I", this.required)
                    }
                }
                else if (typeof this.required == "object") {
                    u = () => {
                        let x = 0
                        for (i in this.required) {
                            if (hasUpgrade("I", this.required[i])) {
                                x++;
                            }
                        }

                        if (x == this.required.length) {
                            return true
                        }
                        else {
                            return false
                        }
                    }


                }



                let c = {}
                c.t = this.cost.t || new Decimal(0)
                c.c = this.cost.c || new Decimal(0)
                c.i = this.cost.i || new Decimal(0)

                if (player.I.enchanted.time.gte(c.t) && player.I.enchanted.compressed.gte(c.c) && player.I.enchanted.infinity.gte(c.i) && u()){
                    return true
                }
                else {
                    return false
                }

            },
            pay() {
                if (!this.cost.t.eq(0)) {
                    player.I.enchanted.time = player.I.enchanted.time.sub(this.cost.t)
                }
                if (!this.cost.c.eq(0)) {
                    player.I.enchanted.compressed = player.I.enchanted.compressed.sub(this.cost.c)
                }
                if (!this.cost.i.eq(0)) {
                    player.I.enchanted.infinity = player.I.enchanted.infinity.sub(this.cost.i)
                }
            },
            unlocked() {return hasMilestone("I",2)},
        },
        123: {
            title: "Hydrocent",
            branches: [113],
            fullDisplay() {
                let c = ""
                let l = []  
                if (!this.cost.t.eq(0)) {
                    l.push(this.cost.t+" Time")
                }
                if (!this.cost.c.eq(0)) {
                    l.push(this.cost.c+" Compressed")
                }
                if (!this.cost.i.eq(0)) {
                    l.push(this.cost.i+" Infinity")
                }

                c = l.join(",<br>")

                if (!c) {
                    c = "None"
                }
                return `<h3>`+this.title+`</h3>
                <br>
                <span>`+this.desc()+``+(this.effectDisplay ? "<br>Currently: "+this.effectDisplay() : "")+`
                <br>
                <br>
                Cost: `+c+`
                <br>`
            },
            desc() {
                return "% lowers the H requirement (capped at 1e25)"
            },
            required: 113,
            cost: {
                t: new Decimal(0),
                c: new Decimal(0),
                i: new Decimal(2)
            },
            canAfford() {
                let u
                
                if (typeof this.required == "function") {
                    u = this.required
                }
                else if (typeof this.required == "number") {
                    u = () => {
                        return hasUpgrade("I", this.required)
                    }
                }
                else if (typeof this.required == "object") {
                    u = () => {
                        let x = 0
                        for (i in this.required) {
                            if (hasUpgrade("I", this.required[i])) {
                                x++;
                            }
                        }

                        if (x == this.required.length) {
                            return true
                        }
                        else {
                            return false
                        }
                    }


                }



                let c = {}
                c.t = this.cost.t || new Decimal(0)
                c.c = this.cost.c || new Decimal(0)
                c.i = this.cost.i || new Decimal(0)

                if (player.I.enchanted.time.gte(c.t) && player.I.enchanted.compressed.gte(c.c) && player.I.enchanted.infinity.gte(c.i) && u()){
                    return true
                }
                else {
                    return false
                }

            },
            pay() {
                if (!this.cost.t.eq(0)) {
                    player.I.enchanted.time = player.I.enchanted.time.sub(this.cost.t)
                }
                if (!this.cost.c.eq(0)) {
                    player.I.enchanted.compressed = player.I.enchanted.compressed.sub(this.cost.c)
                }
                if (!this.cost.i.eq(0)) {
                    player.I.enchanted.infinity = player.I.enchanted.infinity.sub(this.cost.i)
                }
            },
            unlocked() {return hasMilestone("I",2)},
        },
        131: {
            title: "Infinity Challenge 1",
            branches: [121,122,123],
            fullDisplay() {
                let c = ""
                let l = []  
                if (!this.cost.t.eq(0)) {
                    l.push(this.cost.t+" Time")
                }
                if (!this.cost.c.eq(0)) {
                    l.push(this.cost.c+" Compressed")
                }
                if (!this.cost.i.eq(0)) {
                    l.push(this.cost.i+" Infinity")
                }

                c = l.join(",<br>")

                if (!c) {
                    c = "None"
                }
                return `<h3>`+this.title+`</h3>
                <br>
                <span>`+this.desc()+``+(this.effectDisplay ? "<br>Currently: "+this.effectDisplay() : "")+`
                <br>
                <br>
                Cost: `+c+`
                <br>`
            },
            desc() {
                return "Unlock Infinity challenge 1"
            },
            required: [121,122,123],
            cost: {
                t: new Decimal(1),
                c: new Decimal(1),
                i: new Decimal(1)
            },
            canAfford() {
                let u
                
                if (typeof this.required == "function") {
                    u = this.required
                }
                else if (typeof this.required == "number") {
                    u = () => {
                        return hasUpgrade("I", this.required)
                    }
                }
                else if (typeof this.required == "object") {
                    u = () => {
                        let x = 0
                        for (i in this.required) {
                            if (hasUpgrade("I", this.required[i])) {
                                x++;
                            }
                        }

                        if (x == this.required.length) {
                            return true
                        }
                        else {
                            return false
                        }
                    }


                }



                let c = {}
                c.t = this.cost.t || new Decimal(0)
                c.c = this.cost.c || new Decimal(0)
                c.i = this.cost.i || new Decimal(0)

                if (player.I.enchanted.time.gte(c.t) && player.I.enchanted.compressed.gte(c.c) && player.I.enchanted.infinity.gte(c.i) && u()){
                    return true
                }
                else {
                    return false
                }

            },
            pay() {
                if (!this.cost.t.eq(0)) {
                    player.I.enchanted.time = player.I.enchanted.time.sub(this.cost.t)
                }
                if (!this.cost.c.eq(0)) {
                    player.I.enchanted.compressed = player.I.enchanted.compressed.sub(this.cost.c)
                }
                if (!this.cost.i.eq(0)) {
                    player.I.enchanted.infinity = player.I.enchanted.infinity.sub(this.cost.i)
                }
            },
            unlocked() {return hasMilestone("I",2)},
        },
        141: {
            title: "Eternal Infinities",
            branches: [131],
            fullDisplay() {
                let c = ""
                let l = []  
                if (!this.cost.t.eq(0)) {
                    l.push(this.cost.t+" Time")
                }
                if (!this.cost.c.eq(0)) {
                    l.push(this.cost.c+" Compressed")
                }
                if (!this.cost.i.eq(0)) {
                    l.push(this.cost.i+" Infinity")
                }

                c = l.join(",<br>")

                if (!c) {
                    c = "None"
                }
                return `<h3>`+this.title+`</h3>
                <br>
                <span>`+this.desc()+``+(this.effectDisplay ? "<br>Currently: "+this.effectDisplay() : "")+`
                <br>
                <br>
                Cost: `+c+`
                <br>`
            },
            desc() {
                return "Increase TP gain by Infinities"
            },
            required() {
                return hasChallenge("I", 11)
            },
            cost: {
                t: new Decimal(1),
                c: new Decimal(10),
                i: new Decimal(3)
            },
            canAfford() {
                let u
                
                if (typeof this.required == "function") {
                    u = this.required
                }
                else if (typeof this.required == "number") {
                    u = () => {
                        return hasUpgrade("I", this.required)
                    }
                }
                else if (typeof this.required == "object") {
                    u = () => {
                        let x = 0
                        for (i in this.required) {
                            if (hasUpgrade("I", this.required[i])) {
                                x++;
                            }
                        }

                        if (x == this.required.length) {
                            return true
                        }
                        else {
                            return false
                        }
                    }


                }



                let c = {}
                c.t = this.cost.t || new Decimal(0)
                c.c = this.cost.c || new Decimal(0)
                c.i = this.cost.i || new Decimal(0)

                if (player.I.enchanted.time.gte(c.t) && player.I.enchanted.compressed.gte(c.c) && player.I.enchanted.infinity.gte(c.i) && u()){
                    return true
                }
                else {
                    return false
                }

            },
            pay() {
                if (!this.cost.t.eq(0)) {
                    player.I.enchanted.time = player.I.enchanted.time.sub(this.cost.t)
                }
                if (!this.cost.c.eq(0)) {
                    player.I.enchanted.compressed = player.I.enchanted.compressed.sub(this.cost.c)
                }
                if (!this.cost.i.eq(0)) {
                    player.I.enchanted.infinity = player.I.enchanted.infinity.sub(this.cost.i)
                }
            },
            effectCap() {
                let cap = new Decimal(250)
                return cap
            },
            effect() {
                let cap = this.effectCap()
                let eff = player.I.infinities.pow(0.1).floor()

                if (hasChallenge("I", 12)) eff = eff.times(3)


                if (eff.gte(cap)) {
                    return cap
                }
                else {
                    return eff
                }
            },
            effectDisplay() {
                if (this.effect().gte(this.effectCap())) {
                    return format(upgradeEffect(this.layer, this.id))+"x (CAPPED)"
                }
                else {
                    return format(upgradeEffect(this.layer, this.id))+"x"
                }
            },
            unlocked() {return hasMilestone("I",2)},
        },
        142: {
            title: "Eternal Points",
            branches: [131],
            fullDisplay() {
                let c = ""
                let l = []  
                if (!this.cost.t.eq(0)) {
                    l.push(this.cost.t+" Time")
                }
                if (!this.cost.c.eq(0)) {
                    l.push(this.cost.c+" Compressed")
                }
                if (!this.cost.i.eq(0)) {
                    l.push(this.cost.i+" Infinity")
                }

                c = l.join(",<br>")

                if (!c) {
                    c = "None"
                }
                return `<h3>`+this.title+`</h3>
                <br>
                <span>`+this.desc()+``+(this.effectDisplay ? "<br>Currently: "+this.effectDisplay() : "")+`
                <br>
                <br>
                Cost: `+c+`
                <br>`
            },
            desc() {
                return "Increase TF gain by Infinity Points"
            },
            required() {
                return hasChallenge("I", 11)
            },
            cost: {
                t: new Decimal(1),
                c: new Decimal(3),
                i: new Decimal(10)
            },
            canAfford() {
                let u
                
                if (typeof this.required == "function") {
                    u = this.required
                }
                else if (typeof this.required == "number") {
                    u = () => {
                        return hasUpgrade("I", this.required)
                    }
                }
                else if (typeof this.required == "object") {
                    u = () => {
                        let x = 0
                        for (i in this.required) {
                            if (hasUpgrade("I", this.required[i])) {
                                x++;
                            }
                        }

                        if (x == this.required.length) {
                            return true
                        }
                        else {
                            return false
                        }
                    }


                }



                let c = {}
                c.t = this.cost.t || new Decimal(0)
                c.c = this.cost.c || new Decimal(0)
                c.i = this.cost.i || new Decimal(0)

                if (player.I.enchanted.time.gte(c.t) && player.I.enchanted.compressed.gte(c.c) && player.I.enchanted.infinity.gte(c.i) && u()){
                    return true
                }
                else {
                    return false
                }

            },
            pay() {
                if (!this.cost.t.eq(0)) {
                    player.I.enchanted.time = player.I.enchanted.time.sub(this.cost.t)
                }
                if (!this.cost.c.eq(0)) {
                    player.I.enchanted.compressed = player.I.enchanted.compressed.sub(this.cost.c)
                }
                if (!this.cost.i.eq(0)) {
                    player.I.enchanted.infinity = player.I.enchanted.infinity.sub(this.cost.i)
                }
            },
            effectCap() {
                let cap = new Decimal(500)
                return cap
            },
            effect() {
                let cap = this.effectCap()
                let eff = player.I.points.pow(0.2).floor()

                if (hasChallenge("I", 13)) eff = eff.times(3)


                if (eff.gte(cap)) {
                    return cap
                }
                else {
                    return eff
                }
            },
            effectDisplay() {
                if (this.effect().gte(this.effectCap())) {
                    return format(upgradeEffect(this.layer, this.id))+"x (CAPPED)"
                }
                else {
                    return format(upgradeEffect(this.layer, this.id))+"x"
                }
            },
            unlocked() {return hasMilestone("I",2)},
        },
        151: {
            title: "Infinity Challenge 2",
            branches: [141],
            fullDisplay() {
                let c = ""
                let l = []  
                if (!this.cost.t.eq(0)) {
                    l.push(this.cost.t+" Time")
                }
                if (!this.cost.c.eq(0)) {
                    l.push(this.cost.c+" Compressed")
                }
                if (!this.cost.i.eq(0)) {
                    l.push(this.cost.i+" Infinity")
                }

                c = l.join(",<br>")

                if (!c) {
                    c = "None"
                }
                return `<h3>`+this.title+`</h3>
                <br>
                <span>`+this.desc()+``+(this.effectDisplay ? "<br>Currently: "+this.effectDisplay() : "")+`
                <br>
                <br>
                Cost: `+c+`
                <br>`
            },
            desc() {
                return "Unlock Infinity challenge 2"
            },
            required: [141],
            cost: {
                t: new Decimal(0),
                c: new Decimal(15),
                i: new Decimal(0),
            },
            canAfford() {
                let u
                
                if (typeof this.required == "function") {
                    u = this.required
                }
                else if (typeof this.required == "number") {
                    u = () => {
                        return hasUpgrade("I", this.required)
                    }
                }
                else if (typeof this.required == "object") {
                    u = () => {
                        let x = 0
                        for (i in this.required) {
                            if (hasUpgrade("I", this.required[i])) {
                                x++;
                            }
                        }

                        if (x == this.required.length) {
                            return true
                        }
                        else {
                            return false
                        }
                    }


                }



                let c = {}
                c.t = this.cost.t || new Decimal(0)
                c.c = this.cost.c || new Decimal(0)
                c.i = this.cost.i || new Decimal(0)

                if (player.I.enchanted.time.gte(c.t) && player.I.enchanted.compressed.gte(c.c) && player.I.enchanted.infinity.gte(c.i) && u()){
                    return true
                }
                else {
                    return false
                }

            },
            pay() {
                if (!this.cost.t.eq(0)) {
                    player.I.enchanted.time = player.I.enchanted.time.sub(this.cost.t)
                }
                if (!this.cost.c.eq(0)) {
                    player.I.enchanted.compressed = player.I.enchanted.compressed.sub(this.cost.c)
                }
                if (!this.cost.i.eq(0)) {
                    player.I.enchanted.infinity = player.I.enchanted.infinity.sub(this.cost.i)
                }
            },
            unlocked() {return hasMilestone("I",2)},
        },
        152: {
            title: "Infinity Infinity",
            branches: [141],
            fullDisplay() {
                let c = ""
                let l = []  
                if (!this.cost.t.eq(0)) {
                    l.push(this.cost.t+" Time")
                }
                if (!this.cost.c.eq(0)) {
                    l.push(this.cost.c+" Compressed")
                }
                if (!this.cost.i.eq(0)) {
                    l.push(this.cost.i+" Infinity")
                }

                c = l.join(",<br>")

                if (!c) {
                    c = "None"
                }
                return `<h3>`+this.title+`</h3>
                <br>
                <span>`+this.desc()+``+(this.effectDisplay ? "<br>Currently: "+this.effectDisplay() : "")+`
                <br>
                <br>
                Cost: `+c+`
                <br>`
            },
            desc() {
                return "5x Infinites"
            },
            required: [141],
            cost: {
                t: new Decimal(0),
                c: new Decimal(5),
                i: new Decimal(0),
            },
            canAfford() {
                let u
                
                if (typeof this.required == "function") {
                    u = this.required
                }
                else if (typeof this.required == "number") {
                    u = () => {
                        return hasUpgrade("I", this.required)
                    }
                }
                else if (typeof this.required == "object") {
                    u = () => {
                        let x = 0
                        for (i in this.required) {
                            if (hasUpgrade("I", this.required[i])) {
                                x++;
                            }
                        }

                        if (x == this.required.length) {
                            return true
                        }
                        else {
                            return false
                        }
                    }


                }



                let c = {}
                c.t = this.cost.t || new Decimal(0)
                c.c = this.cost.c || new Decimal(0)
                c.i = this.cost.i || new Decimal(0)

                if (player.I.enchanted.time.gte(c.t) && player.I.enchanted.compressed.gte(c.c) && player.I.enchanted.infinity.gte(c.i) && u()){
                    return true
                }
                else {
                    return false
                }

            },
            pay() {
                if (!this.cost.t.eq(0)) {
                    player.I.enchanted.time = player.I.enchanted.time.sub(this.cost.t)
                }
                if (!this.cost.c.eq(0)) {
                    player.I.enchanted.compressed = player.I.enchanted.compressed.sub(this.cost.c)
                }
                if (!this.cost.i.eq(0)) {
                    player.I.enchanted.infinity = player.I.enchanted.infinity.sub(this.cost.i)
                }
            },
            unlocked() {return hasMilestone("I",2)},
        },
        153: {
            title: "Point Point",
            branches: [142],
            fullDisplay() {
                let c = ""
                let l = []  
                if (!this.cost.t.eq(0)) {
                    l.push(this.cost.t+" Time")
                }
                if (!this.cost.c.eq(0)) {
                    l.push(this.cost.c+" Compressed")
                }
                if (!this.cost.i.eq(0)) {
                    l.push(this.cost.i+" Infinity")
                }

                c = l.join(",<br>")

                if (!c) {
                    c = "None"
                }
                return `<h3>`+this.title+`</h3>
                <br>
                <span>`+this.desc()+``+(this.effectDisplay ? "<br>Currently: "+this.effectDisplay() : "")+`
                <br>
                <br>
                Cost: `+c+`
                <br>`
            },
            desc() {
                return "5x Infinity Points"
            },
            required: [142],
            cost: {
                t: new Decimal(0),
                c: new Decimal(0),
                i: new Decimal(5),
            },
            canAfford() {
                let u
                
                if (typeof this.required == "function") {
                    u = this.required
                }
                else if (typeof this.required == "number") {
                    u = () => {
                        return hasUpgrade("I", this.required)
                    }
                }
                else if (typeof this.required == "object") {
                    u = () => {
                        let x = 0
                        for (i in this.required) {
                            if (hasUpgrade("I", this.required[i])) {
                                x++;
                            }
                        }

                        if (x == this.required.length) {
                            return true
                        }
                        else {
                            return false
                        }
                    }


                }



                let c = {}
                c.t = this.cost.t || new Decimal(0)
                c.c = this.cost.c || new Decimal(0)
                c.i = this.cost.i || new Decimal(0)

                if (player.I.enchanted.time.gte(c.t) && player.I.enchanted.compressed.gte(c.c) && player.I.enchanted.infinity.gte(c.i) && u()){
                    return true
                }
                else {
                    return false
                }

            },
            pay() {
                if (!this.cost.t.eq(0)) {
                    player.I.enchanted.time = player.I.enchanted.time.sub(this.cost.t)
                }
                if (!this.cost.c.eq(0)) {
                    player.I.enchanted.compressed = player.I.enchanted.compressed.sub(this.cost.c)
                }
                if (!this.cost.i.eq(0)) {
                    player.I.enchanted.infinity = player.I.enchanted.infinity.sub(this.cost.i)
                }
            },
            unlocked() {return hasMilestone("I",2)},
        },
        154: {
            title: "Infinity Challenge 3",
            branches: [142],
            fullDisplay() {
                let c = ""
                let l = []  
                if (!this.cost.t.eq(0)) {
                    l.push(this.cost.t+" Time")
                }
                if (!this.cost.c.eq(0)) {
                    l.push(this.cost.c+" Compressed")
                }
                if (!this.cost.i.eq(0)) {
                    l.push(this.cost.i+" Infinity")
                }

                c = l.join(",<br>")

                if (!c) {
                    c = "None"
                }
                return `<h3>`+this.title+`</h3>
                <br>
                <span>`+this.desc()+``+(this.effectDisplay ? "<br>Currently: "+this.effectDisplay() : "")+`
                <br>
                <br>
                Cost: `+c+`
                <br>`
            },
            desc() {
                return "Unlock Infinity challenge 3"
            },
            required: [142],
            cost: {
                t: new Decimal(0),
                c: new Decimal(0),
                i: new Decimal(15),
            },
            canAfford() {
                let u
                
                if (typeof this.required == "function") {
                    u = this.required
                }
                else if (typeof this.required == "number") {
                    u = () => {
                        return hasUpgrade("I", this.required)
                    }
                }
                else if (typeof this.required == "object") {
                    u = () => {
                        let x = 0
                        for (i in this.required) {
                            if (hasUpgrade("I", this.required[i])) {
                                x++;
                            }
                        }

                        if (x == this.required.length) {
                            return true
                        }
                        else {
                            return false
                        }
                    }


                }



                let c = {}
                c.t = this.cost.t || new Decimal(0)
                c.c = this.cost.c || new Decimal(0)
                c.i = this.cost.i || new Decimal(0)

                if (player.I.enchanted.time.gte(c.t) && player.I.enchanted.compressed.gte(c.c) && player.I.enchanted.infinity.gte(c.i) && u()){
                    return true
                }
                else {
                    return false
                }

            },
            pay() {
                if (!this.cost.t.eq(0)) {
                    player.I.enchanted.time = player.I.enchanted.time.sub(this.cost.t)
                }
                if (!this.cost.c.eq(0)) {
                    player.I.enchanted.compressed = player.I.enchanted.compressed.sub(this.cost.c)
                }
                if (!this.cost.i.eq(0)) {
                    player.I.enchanted.infinity = player.I.enchanted.infinity.sub(this.cost.i)
                }
            },
            unlocked() {return hasMilestone("I",2)},
        },
        161: {
            title: "Eon",
            branches: [151],
            fullDisplay() {
                let c = ""
                let l = []  
                if (!this.cost.t.eq(0)) {
                    l.push(this.cost.t+" Time")
                }
                if (!this.cost.c.eq(0)) {
                    l.push(this.cost.c+" Compressed")
                }
                if (!this.cost.i.eq(0)) {
                    l.push(this.cost.i+" Infinity")
                }
                
                c = l.join(",<br>")
                
                if (!c) {
                    c = "None"
                }
                return `<h3>`+this.title+`</h3>
                <br>
                <span>`+this.desc()+``+(this.effectDisplay ? "<br>Currently: "+this.effectDisplay() : "")+`
                <br>
                <br>
                Cost: `+c+`
                <br>`
            },
            desc() {
                return "Infinity Time gain is multiplied by 16x"
            },
            required: [162],
            cost: {
                t: new Decimal(6),
                c: new Decimal(0),
                i: new Decimal(0),
            },
            canAfford() {
                let u
                
                if (typeof this.required == "function") {
                    u = this.required
                }
                else if (typeof this.required == "number") {
                    u = () => {
                        return hasUpgrade("I", this.required)
                    }
                }
                else if (typeof this.required == "object") {
                    u = () => {
                        let x = 0
                        for (i in this.required) {
                            if (hasUpgrade("I", this.required[i])) {
                                x++;
                            }
                        }
                        
                        if (x == this.required.length) {
                            return true
                        }
                        else {
                            return false
                        }
                    }
                    
                    
                }
                
                
                
                let c = {}
                c.t = this.cost.t || new Decimal(0)
                c.c = this.cost.c || new Decimal(0)
                c.i = this.cost.i || new Decimal(0)
                
                if (player.I.enchanted.time.gte(c.t) && player.I.enchanted.compressed.gte(c.c) && player.I.enchanted.infinity.gte(c.i) && u()){
                    return true
                }
                else {
                    return false
                }
                
            },
            pay() {
                if (!this.cost.t.eq(0)) {
                    player.I.enchanted.time = player.I.enchanted.time.sub(this.cost.t)
                }
                if (!this.cost.c.eq(0)) {
                    player.I.enchanted.compressed = player.I.enchanted.compressed.sub(this.cost.c)
                }
                if (!this.cost.i.eq(0)) {
                    player.I.enchanted.infinity = player.I.enchanted.infinity.sub(this.cost.i)
                }
            },
            unlocked() {return hasMilestone("I",2)},
        },
        162: {
            title: "Epoch",
            branches: [151],
            fullDisplay() {
                let c = ""
                let l = []  
                if (!this.cost.t.eq(0)) {
                    l.push(this.cost.t+" Time")
                }
                if (!this.cost.c.eq(0)) {
                    l.push(this.cost.c+" Compressed")
                }
                if (!this.cost.i.eq(0)) {
                    l.push(this.cost.i+" Infinity")
                }
                
                c = l.join(",<br>")
                
                if (!c) {
                    c = "None"
                }
                return `<h3>`+this.title+`</h3>
                <br>
                <span>`+this.desc()+``+(this.effectDisplay ? "<br>Currently: "+this.effectDisplay() : "")+`
                <br>
                <br>
                Cost: `+c+`
                <br>`
            },
            desc() {
                return "Infinity Time gain is multiplied by 15x"
            },
            required: [163],
            cost: {
                t: new Decimal(2),
                c: new Decimal(0),
                i: new Decimal(0),
            },
            canAfford() {
                let u
                
                if (typeof this.required == "function") {
                    u = this.required
                }
                else if (typeof this.required == "number") {
                    u = () => {
                        return hasUpgrade("I", this.required)
                    }
                }
                else if (typeof this.required == "object") {
                    u = () => {
                        let x = 0
                        for (i in this.required) {
                            if (hasUpgrade("I", this.required[i])) {
                                x++;
                            }
                        }
                        
                        if (x == this.required.length) {
                            return true
                        }
                        else {
                            return false
                        }
                    }
                    
                    
                }
                
                
                
                let c = {}
                c.t = this.cost.t || new Decimal(0)
                c.c = this.cost.c || new Decimal(0)
                c.i = this.cost.i || new Decimal(0)
                
                if (player.I.enchanted.time.gte(c.t) && player.I.enchanted.compressed.gte(c.c) && player.I.enchanted.infinity.gte(c.i) && u()){
                    return true
                }
                else {
                    return false
                }
                
            },
            pay() {
                if (!this.cost.t.eq(0)) {
                    player.I.enchanted.time = player.I.enchanted.time.sub(this.cost.t)
                }
                if (!this.cost.c.eq(0)) {
                    player.I.enchanted.compressed = player.I.enchanted.compressed.sub(this.cost.c)
                }
                if (!this.cost.i.eq(0)) {
                    player.I.enchanted.infinity = player.I.enchanted.infinity.sub(this.cost.i)
                }
            },
            unlocked() {return hasMilestone("I",2)},
        },
        163: {
            title: "Year",
            branches: [151,152,153,154],
            fullDisplay() {
                let c = ""
                let l = []  
                if (!this.cost.t.eq(0)) {
                    l.push(this.cost.t+" Time")
                }
                if (!this.cost.c.eq(0)) {
                    l.push(this.cost.c+" Compressed")
                }
                if (!this.cost.i.eq(0)) {
                    l.push(this.cost.i+" Infinity")
                }
    
                c = l.join(",<br>")
    
                if (!c) {
                    c = "None"
                }
                return `<h3>`+this.title+`</h3>
                <br>
                <span>`+this.desc()+``+(this.effectDisplay ? "<br>Currently: "+this.effectDisplay() : "")+`
                <br>
                <br>
                Cost: `+c+`
                <br>`
            },
            desc() {
                return "Infinity Time gain is multiplied by 10x more when you have 1.79e308 points"
            },
            required: [151,152,153,154],
            cost: {
                t: new Decimal(1),
                c: new Decimal(0),
                i: new Decimal(0),
            },
            canAfford() {
                let u
                
                if (typeof this.required == "function") {
                    u = this.required
                }
                else if (typeof this.required == "number") {
                    u = () => {
                        return hasUpgrade("I", this.required)
                    }
                }
                else if (typeof this.required == "object") {
                    u = () => {
                        let x = 0
                        for (i in this.required) {
                            if (hasUpgrade("I", this.required[i])) {
                                x++;
                            }
                        }
    
                        if (x == this.required.length) {
                            return true
                        }
                        else {
                            return false
                        }
                    }
    
    
                }
    
    
    
                let c = {}
                c.t = this.cost.t || new Decimal(0)
                c.c = this.cost.c || new Decimal(0)
                c.i = this.cost.i || new Decimal(0)
    
                if (player.I.enchanted.time.gte(c.t) && player.I.enchanted.compressed.gte(c.c) && player.I.enchanted.infinity.gte(c.i) && u()){
                    return true
                }
                else {
                    return false
                }
    
            },
            pay() {
                if (!this.cost.t.eq(0)) {
                    player.I.enchanted.time = player.I.enchanted.time.sub(this.cost.t)
                }
                if (!this.cost.c.eq(0)) {
                    player.I.enchanted.compressed = player.I.enchanted.compressed.sub(this.cost.c)
                }
                if (!this.cost.i.eq(0)) {
                    player.I.enchanted.infinity = player.I.enchanted.infinity.sub(this.cost.i)
                }
            },
            unlocked() {return hasMilestone("I",2)},
        },
        164: {
            title: "Week",
            branches: [154],
            fullDisplay() {
                let c = ""
                let l = []  
                if (!this.cost.t.eq(0)) {
                    l.push(this.cost.t+" Time")
                }
                if (!this.cost.c.eq(0)) {
                    l.push(this.cost.c+" Compressed")
                }
                if (!this.cost.i.eq(0)) {
                    l.push(this.cost.i+" Infinity")
                }
    
                c = l.join(",<br>")
    
                if (!c) {
                    c = "None"
                }
                return `<h3>`+this.title+`</h3>
                <br>
                <span>`+this.desc()+``+(this.effectDisplay ? "<br>Currently: "+this.effectDisplay() : "")+`
                <br>
                <br>
                Cost: `+c+`
                <br>`
            },
            desc() {
                return "Boost Infinity Time based on I reset time"
            },
            effectCap() {
                let cap = 7
                return cap
            },
            effect() {
                let cap = this.effectCap()
                let eff = player.I.resetTime/100 + 1


                if (eff>=cap) {
                    return cap
                }
                else {
                    return eff
                }
            },
            effectDisplay() {
                if (this.effect() == (this.effectCap())) {
                    return format(upgradeEffect(this.layer, this.id))+"x (CAPPED)"
                }
                else {
                    return format(upgradeEffect(this.layer, this.id))+"x"
                }
            },
            required: [151,152,153,154],
            cost: {
                t: new Decimal(10),
                c: new Decimal(0),
                i: new Decimal(0),
            },
            canAfford() {
                let u
                
                if (typeof this.required == "function") {
                    u = this.required
                }
                else if (typeof this.required == "number") {
                    u = () => {
                        return hasUpgrade("I", this.required)
                    }
                }
                else if (typeof this.required == "object") {
                    u = () => {
                        let x = 0
                        for (i in this.required) {
                            if (hasUpgrade("I", this.required[i])) {
                                x++;
                            }
                        }
    
                        if (x == this.required.length) {
                            return true
                        }
                        else {
                            return false
                        }
                    }
    
    
                }
    
    
    
                let c = {}
                c.t = this.cost.t || new Decimal(0)
                c.c = this.cost.c || new Decimal(0)
                c.i = this.cost.i || new Decimal(0)
    
                if (player.I.enchanted.time.gte(c.t) && player.I.enchanted.compressed.gte(c.c) && player.I.enchanted.infinity.gte(c.i) && u()){
                    return true
                }
                else {
                    return false
                }
    
            },
            pay() {
                if (!this.cost.t.eq(0)) {
                    player.I.enchanted.time = player.I.enchanted.time.sub(this.cost.t)
                }
                if (!this.cost.c.eq(0)) {
                    player.I.enchanted.compressed = player.I.enchanted.compressed.sub(this.cost.c)
                }
                if (!this.cost.i.eq(0)) {
                    player.I.enchanted.infinity = player.I.enchanted.infinity.sub(this.cost.i)
                }
            },
            unlocked() {return hasMilestone("I",2)},
        },
        165: {
            title: "Day",
            branches: [154],
            fullDisplay() {
                let c = ""
                let l = []  
                if (!this.cost.t.eq(0)) {
                    l.push(this.cost.t+" Time")
                }
                if (!this.cost.c.eq(0)) {
                    l.push(this.cost.c+" Compressed")
                }
                if (!this.cost.i.eq(0)) {
                    l.push(this.cost.i+" Infinity")
                }
    
                c = l.join(",<br>")
    
                if (!c) {
                    c = "None"
                }
                return `<h3>`+this.title+`</h3>
                <br>
                <span>`+this.desc()+``+(this.effectDisplay ? "<br>Currently: "+this.effectDisplay() : "")+`
                <br>
                <br>
                Cost: `+c+`
                <br>`
            },
            desc() {
                return "Decrease the Time Infinity cost scaling"
            },
            required: [164],
            cost: {
                t: new Decimal(5),
                c: new Decimal(0),
                i: new Decimal(0),
            },
            canAfford() {
                let u
                
                if (typeof this.required == "function") {
                    u = this.required
                }
                else if (typeof this.required == "number") {
                    u = () => {
                        return hasUpgrade("I", this.required)
                    }
                }
                else if (typeof this.required == "object") {
                    u = () => {
                        let x = 0
                        for (i in this.required) {
                            if (hasUpgrade("I", this.required[i])) {
                                x++;
                            }
                        }
    
                        if (x == this.required.length) {
                            return true
                        }
                        else {
                            return false
                        }
                    }
    
    
                }
    
    
    
                let c = {}
                c.t = this.cost.t || new Decimal(0)
                c.c = this.cost.c || new Decimal(0)
                c.i = this.cost.i || new Decimal(0)
    
                if (player.I.enchanted.time.gte(c.t) && player.I.enchanted.compressed.gte(c.c) && player.I.enchanted.infinity.gte(c.i) && u()){
                    return true
                }
                else {
                    return false
                }
    
            },
            pay() {
                if (!this.cost.t.eq(0)) {
                    player.I.enchanted.time = player.I.enchanted.time.sub(this.cost.t)
                }
                if (!this.cost.c.eq(0)) {
                    player.I.enchanted.compressed = player.I.enchanted.compressed.sub(this.cost.c)
                }
                if (!this.cost.i.eq(0)) {
                    player.I.enchanted.infinity = player.I.enchanted.infinity.sub(this.cost.i)
                }
            },
            unlocked() {return hasMilestone("I",2)},
        },
        171: {
            title: "Infinity Challenge 4",
            branches: [161,162,163,164,165],
            fullDisplay() {
                let c = ""
                let l = []  
                if (!this.cost.t.eq(0)) {
                    l.push(this.cost.t+" Time")
                }
                if (!this.cost.c.eq(0)) {
                    l.push(this.cost.c+" Compressed")
                }
                if (!this.cost.i.eq(0)) {
                    l.push(this.cost.i+" Infinity")
                }
    
                c = l.join(",<br>")
    
                if (!c) {
                    c = "None"
                }
                return `<h3>`+this.title+`</h3>
                <br>
                <span>`+this.desc()+``+(this.effectDisplay ? "<br>Currently: "+this.effectDisplay() : "")+`
                <br>
                <br>
                Cost: `+c+`
                <br>`
            },
            desc() {
                return "Unlock Infinity challenge 4"
            },
            required: [161,162,163,164,165],
            cost: {
                t: new Decimal(10),
                c: new Decimal(0),
                i: new Decimal(0),
            },
            canAfford() {
                let u
                
                if (typeof this.required == "function") {
                    u = this.required
                }
                else if (typeof this.required == "number") {
                    u = () => {
                        return hasUpgrade("I", this.required)
                    }
                }
                else if (typeof this.required == "object") {
                    u = () => {
                        let x = 0
                        for (i in this.required) {
                            if (hasUpgrade("I", this.required[i])) {
                                x++;
                            }
                        }
    
                        if (x == this.required.length) {
                            return true
                        }
                        else {
                            return false
                        }
                    }
    
    
                }
    
    
    
                let c = {}
                c.t = this.cost.t || new Decimal(0)
                c.c = this.cost.c || new Decimal(0)
                c.i = this.cost.i || new Decimal(0)
    
                if (player.I.enchanted.time.gte(c.t) && player.I.enchanted.compressed.gte(c.c) && player.I.enchanted.infinity.gte(c.i) && u()){
                    return true
                }
                else {
                    return false
                }
    
            },
            pay() {
                if (!this.cost.t.eq(0)) {
                    player.I.enchanted.time = player.I.enchanted.time.sub(this.cost.t)
                }
                if (!this.cost.c.eq(0)) {
                    player.I.enchanted.compressed = player.I.enchanted.compressed.sub(this.cost.c)
                }
                if (!this.cost.i.eq(0)) {
                    player.I.enchanted.infinity = player.I.enchanted.infinity.sub(this.cost.i)
                }
            },
            unlocked() {return hasMilestone("I",2)},
        },
        181: {
            title: "Passive Infinity",
            branches: [171],
            fullDisplay() {
                let c = ""
                let l = []  
                if (!this.cost.t.eq(0)) {
                    l.push(this.cost.t+" Time")
                }
                if (!this.cost.c.eq(0)) {
                    l.push(this.cost.c+" Compressed")
                }
                if (!this.cost.i.eq(0)) {
                    l.push(this.cost.i+" Infinity")
                }
    
                c = l.join(",<br>")
    
                if (!c) {
                    c = "None"
                }
                return `<h3>`+this.title+`</h3>
                <br>
                <span>`+this.desc()+``+(this.effectDisplay ? "<br>Currently: "+this.effectDisplay() : "")+`
                <br>
                <br>
                Cost: `+c+`
                <br>`
            },
            desc() {
                return "Generate 10% of your Infinties and Infinity Points"
            },
            required: [161,162,163,164,165],
            cost: {
                t: new Decimal(0),
                c: new Decimal(20),
                i: new Decimal(30),
            },
            canAfford() {
                let u
                
                if (typeof this.required == "function") {
                    u = this.required
                }
                else if (typeof this.required == "number") {
                    u = () => {
                        return hasUpgrade("I", this.required)
                    }
                }
                else if (typeof this.required == "object") {
                    u = () => {
                        let x = 0
                        for (i in this.required) {
                            if (hasUpgrade("I", this.required[i])) {
                                x++;
                            }
                        }
    
                        if (x == this.required.length) {
                            return true
                        }
                        else {
                            return false
                        }
                    }
    
    
                }
    
    
    
                let c = {}
                c.t = this.cost.t || new Decimal(0)
                c.c = this.cost.c || new Decimal(0)
                c.i = this.cost.i || new Decimal(0)
    
                if (player.I.enchanted.time.gte(c.t) && player.I.enchanted.compressed.gte(c.c) && player.I.enchanted.infinity.gte(c.i) && u()){
                    return true
                }
                else {
                    return false
                }
    
            },
            pay() {
                if (!this.cost.t.eq(0)) {
                    player.I.enchanted.time = player.I.enchanted.time.sub(this.cost.t)
                }
                if (!this.cost.c.eq(0)) {
                    player.I.enchanted.compressed = player.I.enchanted.compressed.sub(this.cost.c)
                }
                if (!this.cost.i.eq(0)) {
                    player.I.enchanted.infinity = player.I.enchanted.infinity.sub(this.cost.i)
                }
            },
            unlocked() {return hasMilestone("I",2)},
        },
        191: {
            title: "Infinity Challenge 5",
            branches: [171],
            fullDisplay() {
                let c = ""
                let l = []  
                if (!this.cost.t.eq(0)) {
                    l.push(this.cost.t+" Time")
                }
                if (!this.cost.c.eq(0)) {
                    l.push(this.cost.c+" Compressed")
                }
                if (!this.cost.i.eq(0)) {
                    l.push(this.cost.i+" Infinity")
                }
    
                c = l.join(",<br>")
    
                if (!c) {
                    c = "None"
                }
                return `<h3>`+this.title+`</h3>
                <br>
                <span>`+this.desc()+``+(this.effectDisplay ? "<br>Currently: "+this.effectDisplay() : "")+`
                <br>
                <br>
                Cost: `+c+`
                <br>`
            },
            desc() {
                return "Unlock Infinity challenge 5"
            },
            required: [181],
            cost: {
                t: new Decimal(5),
                c: new Decimal(15),
                i: new Decimal(30),
            },
            canAfford() {
                let u
                
                if (typeof this.required == "function") {
                    u = this.required
                }
                else if (typeof this.required == "number") {
                    u = () => {
                        return hasUpgrade("I", this.required)
                    }
                }
                else if (typeof this.required == "object") {
                    u = () => {
                        let x = 0
                        for (i in this.required) {
                            if (hasUpgrade("I", this.required[i])) {
                                x++;
                            }
                        }
    
                        if (x == this.required.length) {
                            return true
                        }
                        else {
                            return false
                        }
                    }
    
    
                }
    
    
    
                let c = {}
                c.t = this.cost.t || new Decimal(0)
                c.c = this.cost.c || new Decimal(0)
                c.i = this.cost.i || new Decimal(0)
    
                if (player.I.enchanted.time.gte(c.t) && player.I.enchanted.compressed.gte(c.c) && player.I.enchanted.infinity.gte(c.i) && u()){
                    return true
                }
                else {
                    return false
                }
    
            },
            pay() {
                if (!this.cost.t.eq(0)) {
                    player.I.enchanted.time = player.I.enchanted.time.sub(this.cost.t)
                }
                if (!this.cost.c.eq(0)) {
                    player.I.enchanted.compressed = player.I.enchanted.compressed.sub(this.cost.c)
                }
                if (!this.cost.i.eq(0)) {
                    player.I.enchanted.infinity = player.I.enchanted.infinity.sub(this.cost.i)
                }
            },
            unlocked() {return hasMilestone("I",2)},
        },
        
        
    },
    milestones: {
        1: {
            requirementDescription: "100 Infinities",
            effectDescription: "Unlock %",
            unlocked() {return true},
            done() {return player.I.infinities.gte(100)},
        },
        2: {
            requirementDescription: "25000 Infinities",
            effectDescription: "Unlock the Infinity tree & new buyable",
            unlocked() {return true},
            done() {return player.I.infinities.gte(25000)},
        },
        3: {
            requirementDescription: "2e7 Infinity Points",
            effectDescription: "Entering Infinty Challenge 1 gives 1500x more Infinities",
            unlocked() {return hasUpgrade("I", 131)},
            done() {return player.I.points.gte(2e7)},
        },
    },
    buyables: {
        11: {
            title: "Infinity Infinities",
            description: "2x Infinities",
            unlocked() {return hasUpgrade("I", 21)},
            cost(x) {
                let c = new Decimal(1.5).pow(x)
                if (x.eq(0)) {
                    c = new Decimal(0)
                }
                if (x.gte(25)) {
                    c = c.pow(1.7)
                }

                return c


            },
            display() {
                return ""+this.description+"<br>Cost: " + format(this.cost()) + " Infinity Points " + "<br>Bought: " + getBuyableAmount(this.layer, this.id) + "<br>Effect: "+format(buyableEffect(this.layer, this.id))+"x"
            },
            canAfford() {
                return player[this.layer].points.gte(this.cost())
            },
            buy() {
                if (player[this.layer].points.sign == -1) return
                player[this.layer].points = player[this.layer].points.sub(this.cost())
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
            },
            effect(x) {
                let eff = new Decimal(2).pow(x)

                return eff
            },
        },
        12: {
            title: "Infinity Infinity Points",
            description: "3x Infinity Points",
            unlocked() {return hasUpgrade("I", 21) && hasMilestone("I", 2)},
            cost(x) {
                let c = new Decimal(4).pow(x.add(x.sub(7).max(0))).add(1)
                if (x.eq(0)) {
                    c = new Decimal(0)
                }
                if (x.gte(7)) {
                    c = c.pow(1.05).floor()
                }
                if (x.gte(10)) {
                    c = c.pow(1.5).floor()
                }

                return c
            },
            display() {
                return ""+this.description+"<br>Cost: " + format(this.cost()) + " Infinity Points " + "<br>Bought: " + getBuyableAmount(this.layer, this.id) + "<br>Effect: "+format(buyableEffect(this.layer, this.id))+"x"
            },
            canAfford() {
                return player[this.layer].points.gte(this.cost())
            },
            buy() {
                if (player[this.layer].points.sign == -1) return
                player[this.layer].points = player[this.layer].points.sub(this.cost())
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
            },
            effect(x) {
                let eff = new Decimal(3).pow(x)


                return eff
            },
        },
    },
    clickables: {
        9991: {
            title: "Reset tree",
            canClick() {return true},
            onClick() {
                player.I.enchanted.infinity = new Decimal(0)
                player.I.enchanted.compressed = new Decimal(0)
                player.I.enchanted.time = new Decimal(0)
                player.I.totalenchanted.infinity = new Decimal(0)
                player.I.totalenchanted.compressed = new Decimal(0)
                player.I.totalenchanted.time = new Decimal(0)
                player.I.infinitytime = 0
                player.I.treefinities = new Decimal(0)
                player.I.treepoints = new Decimal(0)
                player.I.points = new Decimal(25)
                player.I.infinities = new Decimal(25)
                player.I.resetTime = 0
                player.I.upgrades = [11,12,13,14,15,16,21,22,23,24,25,26]
                doReset("I", true)
            },
        },
        11: {
            title: "Popups",
            canClick() {return true},
            onClick() {
                tmp.A.milestonePopups = !tmp.A.milestonePopups
            },
            display() {
                if (tmp.A.milestonePopups) {
                    return "Enabled"
                }
                else {
                    return "Disabled"
                }
            },
            
        },
        21: {
            title: "Enchanted Time",
            canClick() {return this.requirement()},
            onClick() {
                if (this.requirement()) {
                    player.I.totalenchanted.time = player.I.totalenchanted.time.add(1)
                    player.I.enchanted.time = player.I.enchanted.time.add(1)
                }
            },
            display() {
                return "Get 1 Time Infinity<br>Requires: "+formatTime(this.cost())
            },
            cost() {
                let e = new Decimal(7.5)

                if (hasUpgrade("I", 165)) {e = e.div(1.75)}
                let time = new Decimal(30)

                time = time.times(new Decimal(e).pow(player.I.totalenchanted.time.div(5)))
                

                return time
            },
            requirement() {
                let time = this.cost()



                if (new Decimal(player.I.infinitytime).gte(time)) {
                    return true
                }
                else {
                    return false
                }
            },
            style() {
                if (this.canClick()) {
                    x = {
                        width: "175px",
                        backgroundColor: "blue"
                    }
                }
                else {
                    x = {
                        width: "175px",
                    }
                }
                return x
            }
        },
        22: {
            title: "Enchanted Compressed",
            canClick() {return this.requirement()},
            onClick() {
                if (this.requirement()) {
                    player.I.totalenchanted.compressed = player.I.totalenchanted.compressed.add(1)
                    player.I.enchanted.compressed = player.I.enchanted.compressed.add(1)
                }
            },
            display() {
                return "Get 1 Compressed Infinity<br>Requires: "+this.cost()+" Treefinities"
            },
            cost() {
                let inf = player.I.totalenchanted.compressed.pow(1.2).ceil().add(player.I.totalenchanted.compressed.add(1))

                if (inf.gte(111)) {
                    inf = inf.times(inf.sub(109))
                }
                return inf
            },
            requirement() {
                let inf = this.cost()

                if (new Decimal(player.I.treefinities).gte(inf)) {
                    return true
                }
                else {
                    return false
                }
            },
            style() {
                if (this.canClick()) {
                    x = {
                        width: "175px",
                        backgroundColor: "rgb(111,0,255)"
                    }
                }
                else {
                    x = {
                        width: "175px",
                    }
                }
                return x
            }
        },
        23: {
            title: "Enchanted Infinity",
            canClick() {return this.requirement()},
            onClick() {
                if (this.requirement()) {
                    player.I.totalenchanted.infinity = player.I.totalenchanted.infinity.add(1)
                    player.I.enchanted.infinity = player.I.enchanted.infinity.add(1)
                }
            },
            cost() {
                let inf = player.I.totalenchanted.infinity.pow(2).add(player.I.totalenchanted.infinity.add(1))

                if (player.I.totalenchanted.infinity.gte(37)) {
                    inf = inf.pow(1.1).floor()
                }

                if (player.I.totalenchanted.infinity.eq(0)) {
                    inf = new Decimal(1)
                }
                return inf
            },
            display() {
                return "Get 1 Infinite Infinity<br>Requires: "+format(this.cost())+" Tree Points"
            },
            requirement() {
                let inf = this.cost()


                if (new Decimal(player.I.treepoints).gte(inf)) {
                    return true
                }
                else {
                    return false
                }
            },
            style() {
                if (this.canClick()) {
                    x = {
                        width: "175px",
                        backgroundColor: "red"
                    }
                }
                else {
                    x = {
                        width: "175px",
                    }
                }
                return x
            }
        },
        31: {
            title() {
                return "Unlock a new feature in "+this.currentfeature()
            },
            currentfeature() {
                for (i in player.I.feature) {
                    if (!player.I.feature[i]) {
                        return i.toUpperCase()
                    }
                }
                return "None"
            },
            canClick() {return this.requirement()},
            onClick() {
                if (this.requirement()) {
                    player.I.feature[this.currentfeature().toLowerCase()] = true
                }
            },
            display() {
                if (this.currentfeature() == "A") {
                    return "Requires 1.79e308 A"
                }
                if (this.currentfeature() == "B") {
                    return "Requires 1e150 B and 300 Atoms"
                }
                if (this.currentfeature() == "C") {
                    return "Requires 1e100 C and 1e50 BP"
                }
                if (this.currentfeature() == "D") {
                    return "Requires 1e90 D and 1e22 )E"
                }
                if (this.currentfeature() == "E") {
                    return "1e200 E and 30000 Cycles"
                }
                if (this.currentfeature() == "F") {
                    return "1.79e308 "+(player.F.productname || "Product")+" and 1e32 ES completion"
                }
                if (this.currentfeature() == "G") {
                    return "Soon"
                }
                if (this.currentfeature() == "H") {
                    return "Soon"
                }
            },
            requirement() {
                if (this.currentfeature() == "A") {
                    return player.A.points.gte(1.79e308)
                }
                if (this.currentfeature() == "B") {
                    return player.B.points.gte(1e150) && player.A.atoms.gte(300)
                }
                if (this.currentfeature() == "C") {
                    return player.C.points.gte(1e100) && player.B.power.gte(1e50)
                }
                if (this.currentfeature() == "D") {
                    return player.D.points.gte(1e90) && player[")"].energy.gte(1e22)
                }
                if (this.currentfeature() == "E") {
                    return player.E.points.gte(1e200) && player.D.cycle.gte(30000)
                }
                if (this.currentfeature() == "F") {
                    return player.F.product.gte(1.79e308) && player.E.highestescompletion.gte(1e32)
                }
            },
            style() {
                if (this.canClick()) {
                    x = {
                        width: "175px",
                        backgroundColor: tmp[this.currentfeature()].color
                    }
                }
                else {
                    x = {
                        width: "175px",
                    }
                }
                return x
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
                    return "You have "+format(player.I.infinities)+" infinites"
                }],
                ["display-text", () => {
                    if (player.I.infgain.eq(1)) {
                        return "You gain "+format(player.I.infgain)+" infinity every reset"
                    }
                    else {
                        return "You gain "+format(player.I.infgain)+" infinities every reset"
                    }
                    
                }],
                "blank",
                ["upgrades",[1,2]],
                "blank",
            ],
    
            unlocked() {return true}
        },
        "Milestones": {
            content: [
                "main-display",
                "prestige-button",
                "blank",
                ["clickables", ["1"]],
                "milestones",
                "blank",
            ],
    
            unlocked() {return true}
        },
        "Buyables": {
            content: [
                "main-display",
                "prestige-button",
                "blank",
                "buyables",
                ["upgrades", [999]],
                "blank",
            ],
    
            unlocked() {return hasUpgrade("I", 21)}
        },
        "Infinity Tree": {
            content() {
                let c = []
                c.push("main-display")
                if (player.I.enchanted) {
                    c.push(["display-text",
                        'You have <h2 style="color: blue; text-shadow: 0px 0px 10px black; display: inline;">' + format(player.I.enchanted.time, 2) + '</h2><span> Enchanted Time Infinities</span>'
                    ])
                    c.push("blank")
                    c.push(["display-text", 
                        'You have <h2 style="color: rgb(111, 0, 255); text-shadow: 0px 0px 10px black; display: inline;">' + format(player.I.enchanted.compressed, 2) + '</h2><span> Enchanted Compressed Infinities</span>'
                    ])
                    c.push("blank")
                    c.push(["display-text",
                        'You have <h2 style="color: red; text-shadow: 0px 0px 10px black; display: inline;">' + format(player.I.enchanted.infinity, 2) + '</h2><span> Enchanted Infinite Infinities</span>'
                    ])
                    c.push("blank")
                }
                c.push("prestige-button")
                c.push("blank")
                c.push(["display-text",
                    "You have "+format(player.I.treefinities)+" Treefinites"
                ]),
                c.push(["display-text",
                    "You have "+format(player.I.treepoints)+" Tree points"
                ]),
                c.push(["display-text",
                    'You have ' + formatTime(player.I.infinitytime, 2) + '<span> Infinity Time</span>'
                ])
                c.push(["display-text",
                    "You gain "+format(player.I.tfgain)+(player.I.tfgain.eq(1) ? " Treefinity" : " Treefinities")+" every reset"
                    
                ])
                c.push(["display-text",
                    "You gain "+format(player.I.tpgain)+(player.I.tpgain.eq(1) ? " Tree point" : " Tree points")+" every reset"
                ])
                c.push(["display-text",
                    "You will gain "+(player.I.itmult != 1 ? formatTime(player.I.resetTime) + " * " + format(player.I.itmult) + " = " + formatTime(player.I.resetTime * player.I.itmult) : formatTime(player.I.resetTime))+" Infinity Time on reset"
                ])
                c.push("blank")
                c.push(["clickables", [2]])
                c.push("blank")
                c.push("blank")
                for (let i = 10; i <= tmp.I.upgrades.rows; i++) {
                    c.push(["upgrades", [i]])
                    c.push("blank")
                }
                c.push("blank")
                c.push(["clickable", [9991]])


                return c
            },
    
            unlocked() {return hasMilestone("I", 2)}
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
    
            unlocked() {return hasUpgrade("I", 131)}
        },
        "Feature": {
            content: [
                "main-display",
                "prestige-button",
                "blank",
                "blank",
                ["clickable",31],
                "blank",
            ],
    
            unlocked() {return hasChallenge("I", 15)}
        },
    },
    challenges: {
        11: {
            name: "Infinite Challenge",
            challengeDescription() { 
                let x = "LP is ^0.01 but & boosts LP"
                if (inChallenge("I", 11)) {
                    x = "LP is ^0.01 but & boosts LP<br>Currently: "+format(this.inChallengeEffect())+"x"
                }
                else {
                    x = "LP is ^0.01 but & boosts LP"
                }
                return x
            },
            goalDescription() {
                return "Get 1e65 LP"
            },
            canComplete(){
                return player.points.gte(1e65)
            },
            unlocked() { 
                return (hasUpgrade("I", 131)) 
            },
            rewardEffect() {
                return new Decimal(2)
            },
            inChallengeEffect() {
                return player["&"].points.pow(6).add(1)
            },
            currencyDisplayName: "points",
            completionLimit: 1,
            rewardDescription() {
                let x = "No longer reset & on infinity"
                return x
            },
            onEnter() {
                player.points = player.points
            }
        },
        12: {
            name: "Infinity Carry",
            challengeDescription() { 
                let x
                if (inChallenge("I", 12)) {
                    x = "A requirement is 1.79e308 and mult is 1 but Infinities boost A requirement and LP, you cant earn B<br>Currently: "+format(this.inChallengeEffect())+"x"
                }
                else {
                    x = "A requirement is 1.79e308 and mult is 1 but Infinities boost A requirement and LP, you cant earn B"
                }
                return x
            },
            goalDescription() {
                return "Get 1e245 LP"
            },
            canComplete(){
                return player.points.gte(1e245)
            },
            unlocked() { 
                return (hasUpgrade("I", 151)) 
            },
            rewardEffect() {
                return new Decimal(2)
            },
            inChallengeEffect() {
                return player.I.infinities.pow(11.53).add(1)
            },
            currencyDisplayName: "points",
            completionLimit: 1,
            rewardDescription() {
                let x = "Eternal Infinities is tripled"
                return x
            },
            onEnter() {
                player.points = player.points
            }
        },
        13: {
            name: "Infinity Point Carry",
            challengeDescription() { 
                let x
                if (inChallenge("I", 13)) {
                    x = "LP gain is based of Infinity Points<br>Currently: "+format(this.inChallengeEffect())
                }
                else {
                    x = "LP gain is based of Infinity Points"
                }
                return x
            },
            goalDescription() {
                return "Get 1e20 GPS"
            },
            canComplete(){
                return player.G.gps.gte(1e20)
            },
            unlocked() { 
                return (hasUpgrade("I", 154)) 
            },
            rewardEffect() {
                return new Decimal(2)
            },
            inChallengeEffect() {
                return player.I.points.pow(2)
            },
            currencyDisplayName: "points",
            completionLimit: 1,
            rewardDescription() {
                let x = "Eternal Points is tripled"
                return x
            },
            onEnter() {
                player.points = player.points
            }
        },
        14: {
            name: "Infinity Wait",
            challengeDescription() { 
                let x
                if (inChallenge("I", 14)) {
                    x = "LP gain is ^0.5, Game speed is divided based on LP<br>Currently: /"+format(this.inChallengeEffect())
                }
                else {
                    x = "LP gain is ^0.5, Game speed is divided based on LP"
                }
                return x
            },
            goalDescription() {
                return "Get 1.79e308 LP"
            },
            canComplete(){
                return player.points.gte(1.79e308)
            },
            unlocked() { 
                return (hasUpgrade("I", 171)) 
            },
            rewardEffect() {
                return new Decimal(player["%"].points).pow(0.1)
            },
            inChallengeEffect() {
                return player.points.add(1).log(10).add(1)
            },
            currencyDisplayName: "points",
            completionLimit: 1,
            rewardDescription() {
                let x = "% boosts TP and TF<br>Currently: "+format(this.rewardEffect())+"x"
                return x
            },
            onEnter() {
                player.points = player.points
            }
        },
        15: {
            name: "Infinity Challenge Omega",
            challengeDescription() { 
                let x
                if (inChallenge("I", 14)) {
                    x = "Every Infinity challenge but Infinity Points and Infinities lower the A and B requirement. There is special content and Hydrogen exponents to LP are applied."
                }
                else {
                    x = "Every Infinity challenge but Infinity Points and Infinities lower the A and B requirement. There is special content and Hydrogen exponents to LP are applied."
                }
                return x
            },
            goalDescription() {
                return "Get 1.79e308 LP"
            },
            countsAs: [11,12,13,14],
            canComplete(){
                return player.points.gte(1.79e308)
            },
            unlocked() { 
                return (hasUpgrade("I", 191)) 
            },
            infinitypoint() {
                return new Decimal(player.I.totalenchanted.infinity)
            },
            infinity() {
                return new Decimal(player.I.totalenchanted.compressed).pow(3)
            },
            inChallengeEffect() {
                return player.I.points.times(player.I.infinities).pow(10)
            },
            currencyDisplayName: "points",
            completionLimit: 1,
            rewardDescription() {
                let x = "Unlock Infinity Features, Compressed and Infinity Infinities boost Infinities and Infinity points<br>Currently: "+format(this.infinitypoint())+"x for Infinity Points, "+format(this.infinity())+"x for Infinities"
                return x
            },
            onEnter() {
                player.points = player.points
            }
        },
    }
})
