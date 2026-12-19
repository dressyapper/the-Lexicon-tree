addLayer("G", {
    name: "G", // This is optional, only used in a few places, If absent it just uses the layer id.
    symbol: "G", // This appears on the layer's node. Default is the id with the first letter capitalized
    position: 0, // Horizontal position within a row. By default it uses the layer id and sorts in alphabetical order
    startData() { return {
        unlocked: true,
		points: new Decimal(0),
        generators: {
            lp: {
                amt: new Decimal(0),
                level: new Decimal(0),
                power: new Decimal(0),
    
                //base earn
                base: new Decimal(1),
    
                // floor(power/req)
                req: new Decimal(100),
    
                //effect formula (level)
                effect(level) {
                    let eff = level.add(1).pow(7.5)
                    if (level.gte(100)) {
                        eff = new Decimal(100).add(1).pow(7.5).times(level.sub(100).pow(0.9).add(1))
                    }
                    return eff
                },
    
                unlocked() {
                    return hasChallenge("G", 11)
                }
            },
            a: {
                amt: new Decimal(0),
                level: new Decimal(0),
                power: new Decimal(0),
    
                //base earn
                base: new Decimal(1),
    
                // floor(power/req)
                req: new Decimal(100),
    
                //effect formula (level)
                effect(level) {
                    let eff = level.add(1).pow(6)
                    if (level.gte(100)) {
                        eff = new Decimal(100).add(1).pow(6).times(level.sub(100).pow(0.5).add(1))
                    }
                    return eff
                },
    
                unlocked() {
                    return hasChallenge("G", 12)
                }
            },
            "&": {
                amt: new Decimal(0),
                level: new Decimal(0),
                power: new Decimal(0),
    
                //base earn
                base: new Decimal(10),
    
                // floor(power/req)
                req: new Decimal(1000),
    
                //effect formula (level)
                effect(level) {
                    let eff = level.add(1).pow(10)
                    if (eff.gte(1e100)) {
                        eff = new Decimal(1e100).times(eff.div(1e100).pow(0.5).add(1))
                    }
                    return eff
                },
    
                unlocked() {
                    return hasChallenge("G", 13)
                }
            },
            b: {
                amt: new Decimal(0),
                level: new Decimal(0),
                power: new Decimal(0),
    
                //base earn
                base: new Decimal(100),
    
                // floor(power/req)
                req: new Decimal(10000),
    
                //effect formula (level)
                effect(level) {
                    let eff = level.add(1).pow(5)
                    if (level.gte(100)) {
                        eff = new Decimal(100).add(1).pow(5).times(level.sub(100).pow(0.45).add(1))
                    }
                    return eff
                },
    
                unlocked() {
                    return hasChallenge("G", 14)
                }
            },
            c: {
                amt: new Decimal(0),
                level: new Decimal(0),
                power: new Decimal(0),
    
                //base earn
                base: new Decimal(1000),
    
                // floor(power/req)
                req: new Decimal(100000),
    
                //effect formula (level)
                effect(level) {
                    let eff = level.add(1).pow(2.5)
                    if (level.gte(75)) {
                        eff = new Decimal(75).add(1).pow(2.5).times(level.sub(75).pow(0.90).add(1))
                    }
                    return eff
                },
    
                unlocked() {
                    return hasChallenge("G", 15)
                }
            },
            d: {
                amt: new Decimal(0),
                level: new Decimal(0),
                power: new Decimal(0),
    
                //base earn
                base: new Decimal(10000),
    
                // floor(power/req)
                req: new Decimal(1000000),
    
                //effect formula (level)
                effect(level) {
                    let eff = level.add(1).pow(2)
                    if (level.gte(75)) {
                        eff = new Decimal(75).add(1).pow(2).times(level.sub(75).pow(0.90).add(1))
                    }
                    return eff
                },
    
                unlocked() {
                    return hasChallenge("G", 16)
                }
            },
            e: {
                amt: new Decimal(0),
                level: new Decimal(0),
                power: new Decimal(0),
    
                //base earn
                base: new Decimal(1000000),
    
                // floor(power/req)
                req: new Decimal(10000000),
    
                //effect formula (level)
                effect(level) {
                    let eff = level.add(1).pow(2)
                    if (level.gte(1000)) {
                        eff = new Decimal(1000).add(1).pow(2).times(level.sub(1000).pow(0.01).add(1))
                    }
                    return eff
                },
    
                unlocked() {
                    return hasChallenge("G", 21)
                }
            },
            f: {
                amt: new Decimal(0),
                level: new Decimal(0),
                power: new Decimal(0),
    
                //base earn
                base: new Decimal(10000000),
    
                // floor(power/req)
                req: new Decimal(100000000),
    
                //effect formula (level)
                effect(level) {
                    let eff = level.add(1).pow(1.5)
                    if (level.gte(1000)) {
                        eff = new Decimal(1000).add(1).pow(1.5).times(level.sub(1000).pow(0.50).add(1))
                    }
                    return eff
                },
    
                unlocked() {
                    return hasChallenge("G", 22)
                }
            },
        },

        gps: new Decimal(0),
        expgps: new Decimal(1.1),

        genbuyableid: {
            lp: 11,
            a: 12,
            "&": 13,
            b: 14,
            c: 15,
            d: 16,
            e: 21,
            f: 22,
        },

        anti: {
            //Anti-generator challenge effects
            lp: new Decimal(1),

            //
            "&": new Decimal(0),
        }
    }},
    gpsboostexp() {
        let x = new Decimal(1.1)

        x = x.times(new Decimal(player["%"] ? new Decimal(player["%"].effect.g).add(1) : 1))


        player.G.expgps = x
    },
    color: "rgb(127, 0, 255)",
    milestonePopups: true,
    autoUpgrade() {
        return hasUpgrade("&", 21)
    },
    update(diff) {
        if (inChallenge("G", 11)) {
            if (challengeCompletions("G", 11) == 0) {
                player.G.anti.lp = player.G.anti.lp.times(1.005)
            }
            else if (challengeCompletions("G", 11) == 1){
                player.G.anti.lp = player.G.anti.lp.times(1.01)
            }
            else if (challengeCompletions("G", 11) == 2){
                player.G.anti.lp = player.G.anti.lp.times(1.5)
            }
            else if (challengeCompletions("G", 11) == 3){
                player.G.anti.lp = player.G.anti.lp.times(1.75)
            }
            else if (challengeCompletions("G", 11) == 4){
                player.G.anti.lp = player.G.anti.lp.times(2)
            }
        }
        else {
            player.G.anti.lp = new Decimal(1)
        }

        if (inChallenge("G", 13)) {
            player.G.anti["&"] = player.G.anti["&"].add(0.05)
            if (player.G.anti["&"].gte(1)) {
                player.A.upgrades.splice(player.A.upgrades.length-1,1)
                player.G.anti["&"] = new Decimal(0)
            }
        }



        for (i in player.G.generators) {
            player.G.generators[i].amt = getBuyableAmount("G", player.G.genbuyableid[i])
        }

        if (player.G.upgrades.length >= 56) {
            player.G.gps = player.G.generators.lp.power.max(1).times(player.G.generators.a.power.max(1).times(player.G.generators["&"].power.max(1).times(player.G.generators.b.power.max(1).times(player.G.generators.c.power.max(1).times(player.G.generators.d.power.max(1).times(player.G.generators.e.power.max(1).times(player.G.generators.f.power.max(1)))))))).pow(player.G.expgps)
        }
        else {
            player.G.gps = player.G.generators.lp.power.max(1).times(player.G.generators.a.power.max(1).times(player.G.generators["&"].power.max(1).times(player.G.generators.b.power.max(1).times(player.G.generators.c.power.max(1).times(player.G.generators.d.power.max(1).times(player.G.generators.e.power.max(1).times(player.G.generators.f.power.max(1))))))))
        }
        if (player.G.gps.gte(1.79e308) && !player.breakinf) {
            player.G.gps = new Decimal(1.79e308)
        }




        let base = {
            lp: new Decimal(structuredClone(layerG.startgen.lp.base)),
            a: new Decimal(structuredClone(layerG.startgen.a.base)),
            "&": new Decimal(structuredClone(layerG.startgen["&"].base)),
            b: new Decimal(structuredClone(layerG.startgen.b.base)),
            c: new Decimal(structuredClone(layerG.startgen.c.base)),
            d: new Decimal(structuredClone(layerG.startgen.d.base)), 
            e: new Decimal(structuredClone(layerG.startgen.e.base)),
            f: new Decimal(structuredClone(layerG.startgen.f.base)),

        }

        for (i in base) {
            if (base[i].eq(0)) {
                base[i] = new Decimal(layerG.startgen[i].base)
            }
        }

        if (hasUpgrade("G", 31)) {base.lp = base.lp.add(1)}
        if (hasUpgrade("G", 32)) {base.lp = base.lp.add(2)}
        if (hasUpgrade("G", 33)) {base.lp = base.lp.add(5)}
        if (hasUpgrade("G", 34)) {base.lp = base.lp.add(10)}
        if (hasUpgrade("G", 35)) {base.lp = base.lp.add(15)}
        if (hasUpgrade("G", 36)) {base.lp = base.lp.add(36)}
        if (hasAchievement("Ach", 73)) {base.lp = base.lp.add(10000)}


        if (hasUpgrade("G", 41)) {base.a = base.a.add(10)}
        if (hasUpgrade("G", 42)) {base.a = base.a.add(20)}
        if (hasUpgrade("G", 43)) {base.a = base.a.add(50)}
        if (hasUpgrade("G", 44)) {base.a = base.a.add(100)}
        if (hasUpgrade("G", 45)) {base.a = base.a.add(150)}
        if (hasUpgrade("G", 46)) {base.a = base.a.add(100000)}


        if (hasUpgrade("G", 51)) {base["&"] = base["&"].add(100)}
        if (hasUpgrade("G", 52)) {base["&"] = base["&"].add(200)}
        if (hasUpgrade("G", 53)) {base["&"] = base["&"].add(500)}
        if (hasUpgrade("G", 54)) {base["&"] = base["&"].add(1000)}
        if (hasUpgrade("G", 55)) {base["&"] = base["&"].add(1500)}
        if (hasUpgrade("G", 56)) {base["&"] = base["&"].add(2000)}

        if (hasUpgrade("G", 61)) {base.b = base.b.add(1000)}
        if (hasUpgrade("G", 62)) {base.b = base.b.add(2000)}
        if (hasUpgrade("G", 63)) {base.b = base.b.add(5000)}
        if (hasUpgrade("G", 64)) {base.b = base.b.add(10000)}
        if (hasUpgrade("G", 65)) {base.b = base.b.add(15000)}
        if (hasUpgrade("G", 66)) {base.b = base.b.add(1e6)}

        if (hasUpgrade("G", 71)) {base.c = base.c.times(1.1)}
        if (hasUpgrade("G", 72)) {base.c = base.c.times(1.2)}
        if (hasUpgrade("G", 73)) {base.c = base.c.times(1.3)}
        if (hasUpgrade("G", 74)) {base.c = base.c.times(1.4)}
        if (hasUpgrade("G", 75)) {base.c = base.c.times(1.5)}
        if (hasUpgrade("G", 76)) {base.c = base.c.times(2)}

        if (hasUpgrade("G", 81)) {base.d = base.d.times(1.2)}
        if (hasUpgrade("G", 82)) {base.d = base.d.times(1.4)}
        if (hasUpgrade("G", 83)) {base.d = base.d.times(1.6)}
        if (hasUpgrade("G", 84)) {base.d = base.d.times(1.8)}
        if (hasUpgrade("G", 85)) {base.d = base.d.times(2)}
        if (hasUpgrade("G", 86)) {base.d = base.d.times(4)}

        if (hasUpgrade("G", 91)) {base.e = base.e.times(1.5)}
        if (hasUpgrade("G", 92)) {base.e = base.e.times(2)}
        if (hasUpgrade("G", 93)) {base.e = base.e.times(2.5)}
        if (hasUpgrade("G", 94)) {base.e = base.e.times(3)}
        if (hasUpgrade("G", 95)) {base.e = base.e.times(3.5)}
        if (hasUpgrade("G", 96)) {base.e = base.e.times(10)}

        if (hasUpgrade("G", 101)) {base.f = base.f.times(100)}
        if (hasUpgrade("G", 102)) {base.f = base.f.times(200)}
        if (hasUpgrade("G", 103)) {base.f = base.f.times(300)}
        if (hasUpgrade("G", 104)) {base.f = base.f.times(400)}
        if (hasUpgrade("G", 105)) {base.f = base.f.times(500)}
        if (hasUpgrade("G", 106)) {base.f = base.f.times(1000)}


        base.a = base.a.pow(buyableEffect("H", 12))
        base["&"] = base["&"].pow(buyableEffect("H", 12))
        base.b = base.b.pow(buyableEffect("H", 12))
        base.c = base.c.pow(buyableEffect("H", 12))
        base.d = base.d.pow(buyableEffect("H", 12))
        base.e = base.e.pow(buyableEffect("H", 12))
        base.f = base.f.pow(buyableEffect("H", 12))

        if (hasUpgrade("I", 11)) {
            base.a = base.a.times(10)
            base["&"] = base["&"].times(10)
            base.b = base.b.times(10)
            base.c = base.c.times(10)
            base.d = base.d.times(10)
            base.e = base.e.times(10)
            base.f = base.f.times(10)
        }

        if (hasUpgrade("I", 13)) {
            base.a = base.a.times(upgradeEffect("I", 13))
            base["&"] = base["&"].times(upgradeEffect("I", 13))
            base.b = base.b.times(upgradeEffect("I", 13))
            base.c = base.c.times(upgradeEffect("I", 13))
            base.d = base.d.times(upgradeEffect("I", 13))
            base.e = base.e.times(upgradeEffect("I", 13))
            base.f = base.f.times(upgradeEffect("I", 13))
        }

        if (hasUpgrade("I", 23)) {
            base.a = base.a.times(1e15)
            base["&"] = base["&"].times(1e15)
            base.b = base.b.times(1e15)
            base.c = base.c.times(1e15)
            base.d = base.d.times(1e15)
            base.e = base.e.times(1e15)
            base.f = base.f.times(1e15)
        }

        if (hasUpgrade("I", 122)) {
            base.a = base.a.times(upgradeEffect("I", 122))
            base["&"] = base["&"].times(upgradeEffect("I", 122))
            base.b = base.b.times(upgradeEffect("I", 122))
            base.c = base.c.times(upgradeEffect("I", 122))
            base.d = base.d.times(upgradeEffect("I", 122))
            base.e = base.e.times(upgradeEffect("I", 122))
            base.f = base.f.times(upgradeEffect("I", 122))
        }

        if (player.I.feature.a) {
            base.a = base.a.times(tmp.A.atomeff)
            base["&"] = base["&"].times(tmp.A.atomeff)
            base.b = base.b.times(tmp.A.atomeff)
            base.c = base.c.times(tmp.A.atomeff)
            base.d = base.d.times(tmp.A.atomeff)
            base.e = base.e.times(tmp.A.atomeff)
            base.f = base.f.times(tmp.A.atomeff)
        }

        

        for (i in player.G.generators) {
            player.G.generators[i].base = base[i]
        }



        if (!player.paused && player.G.total.gt(0)) {
            for (genname in player.G.generators) {
                let gen = player.G.generators[genname]
                if (!gen || !gen.req || !gen.base) {
                    return
                }
                else if (gen.req.eq(Infinity) || gen.req.eq(0) || gen.base.eq(0)) {
                    return
                }
                else {
                    if (gen.unlocked()) {
                        if (!gen.level) {
                            gen.level = new Decimal(0)
                        }
                        gen.req = layerG.startgen[genname].req
                        gen.level = gen.power.div(gen.req).floor()
                        gen.power = gen.power.add(gen.base.div(20).div(new Decimal(gen.level).max(1).pow(0.9).div(new Decimal(challengeCompletions("G",player.G.genbuyableid[genname])).add(1).pow(3)).pow(new Decimal(1).div(gen.amt.add(1)))).max(1.01).log(new Decimal(gen.level).sub(3000).div(100).add(1).max(1.01)).times(diff).times(20))
                    }
                    else {
                        gen.power = new Decimal(0)
                        gen.level = new Decimal(0)
                    }
                }
            }
        }
    },
    onPrestige(gain) {
        console.log(gain)
        function antigen(amt) {
            const challenges = [11,12,13,14,15,16,21,22]
            let cancomp = []
            let a = amt.div(1).floor()
            for (const i in challenges) {
                console.log(i, challenges[i])
                if (player.G.challenges[challenges[i]] < (tmp.G.challenges[challenges[i]].completionLimit || 5)) {
                    cancomp.push(challenges[i])
                }
            }


            if (a.eq(0) || cancomp.length == 0) {
                return
            }
            else {
                player.G.challenges[cancomp[Math.floor(Math.random() * cancomp.length)]] += 1
                a = a.sub(1)
                antigen(a)
            }
        }

        if (hasUpgrade("&", 104)) {
            antigen(gain)   
        }
    },
    requires() {
        let req = new Decimal(5)
        

        return req
    },
    tooltip() {
        let x =  player.G.points+" G"
        if ( challengeCompletions("G", 11) >= 3) x += "<br>"+format(player.G.gps)+" GPS"

        return x
    },

    resource: "G", // Name of prestige currency
    baseResource: "F", // Name of resource prestige is based on
    baseAmount() {return player.F.points}, // Get the current amount of baseResource
    type: "normal", // normal: cost to gain currency depends on amount gained. static: cost depends on how much you already have
    branches: ["F"],
    exponent() {
        let exp = new Decimal(1)

        return exp
    }, // Prestige currency exponent
    gainMult() { // Calculate the multiplier for main currency from bonuses
        mult = new Decimal(1)
        return mult
    },
    doReset(reset) {
        if (layers[reset].row <= this.row) return 

        let keep = []

        layerDataReset(this.layer, keep)

        
    },
    /*prestigeButtonText() {
        try {
            if (tmp[this.layer].layerShown && tmp[this.layer].ampersandformula.gte(1)) {
                return `${player[this.layer].points.lt(1e3) ? (tmp[this.layer].resetDescription !== undefined ? tmp[this.layer].resetDescription : "Reset for ") : ""}+<b>${formatWhole(tmp[this.layer].resetGain)}</b> ${tmp[this.layer].resource} ${tmp[this.layer].resetGain.lt(100) && player[this.layer].points.lt(1e3) ? `<br><br>Next at ${(tmp[this.layer].roundUpCost ? formatWhole(tmp[this.layer].nextAt) : format(tmp[this.layer].nextAt))} ${tmp[this.layer].baseResource}` : ""}` + "<b><br> and +"+formatWhole(tmp[this.layer].ampersandformula)+" &"
            }
            else {
                return `${player[this.layer].points.lt(1e3) ? (tmp[this.layer].resetDescription !== undefined ? tmp[this.layer].resetDescription : "Reset for ") : ""}+<b>${formatWhole(tmp[this.layer].resetGain)}</b> ${tmp[this.layer].resource} ${tmp[this.layer].resetGain.lt(100) && player[this.layer].points.lt(1e3) ? `<br><br>Next at ${(tmp[this.layer].roundUpCost ? formatWhole(tmp[this.layer].nextAt) : format(tmp[this.layer].nextAt))} ${tmp[this.layer].baseResource}` : ""}`
            }
        }
        catch {
            return "Please wait..."
        }
    },*/
    passiveGeneration() {
        function cangenerate() {
            let cangen = true
            return cangen
        }
        let pg = new Decimal(0)

        if (!cangenerate()) {
            pg = new Decimal(0)
        }
        return pg
    },
    gainExp() { // Calculate the exponent on main currency from bonuses
        let exp = new Decimal(1)
        return exp
    },
    row: 6, // Row the layer is in on the tree (0 is the first row)
    hotkeys: [
        {key: "f", description: "f: Reset for F", onPress(){if (canReset(this.layer)) doReset(this.layer)}},
    ],
    effect() {
        let effect = new Decimal("hi")

        return effect
    },
    effectDescription() {
        return "and your "+"nothing"+" boost nothing by "+"nothing"
    },
    gameview() {
        return 0
    },
    layerShown(){
        if (player.F.total.gte(7) && hasUpgrade("F", 51) && hasUpgrade("F", 52) && hasUpgrade("F", 53) && hasUpgrade("F", 54)) {
            player[this.layer].shown = true
        }
        return player[this.layer].shown && player.gameview.includes(this.gameview())
    },
    upgrades: {
        11: {
            title: "Generator LP",
            description: "Unlock the anti-generator LP",
            cost() {return new Decimal(1)},
        },
        12: {
            title: "Generator A",
            description: "Unlock the anti-generator A",
            cost() {return new Decimal(1)},
            unlocked() {return hasUpgrade("G", 11) }
        },
        13: {
            title: "Generator &",
            description: "Unlock the anti-generator &",
            cost() {return new Decimal(1)},
            unlocked() {return hasUpgrade("G", 12) }
        },
        14: {
            title: "Generator B",
            description: "Unlock the anti-generator B",
            cost() {return new Decimal(1)},
            unlocked() {return hasUpgrade("G", 12) }
        },
        15: {
            title: "Generator C",
            description: "Unlock the anti-generator C",
            cost() {return new Decimal(1)},
            unlocked() {return hasUpgrade("G", 14) }
        },
        16: {
            title: "Generator D",
            description: "Unlock the anti-generator D",
            cost() {return new Decimal(1)},
            unlocked() {return hasUpgrade("G", 15) }
        },
        21: {
            title: "Generator E",
            description: "Unlock the anti-generator E",
            cost() {return new Decimal(2)},
            unlocked() {return hasUpgrade("G", 16) }
        },
        22: {
            title: "Generator F",
            description: "Unlock the anti-generator F",
            cost() {return new Decimal(2)},
            unlocked() {return hasUpgrade("G", 21) }
        },

        31: {
            title: "LP Earn I",
            description: "+1 generation base",
            currencyLayer: "G",
            currencyInternalName: "gps",
            currencyDisplayName() { return "GPS" },
            unlocked() { return challengeCompletions("G", 11) >= 3 },
            pay() {}
        },
        32: {
            title: "LP Earn II",
            description: "+2 generation base",
            currencyLayer: "G",
            currencyInternalName: "gps",
            currencyDisplayName() { return "GPS" },
            unlocked() { return hasUpgrade("G", 31) },
            pay() {}
        },
        33: {
            title: "LP Earn III",
            description: "+5 generation base",
            currencyLayer: "G",
            currencyInternalName: "gps",
            currencyDisplayName() { return "GPS" },
            unlocked() { return hasUpgrade("G", 32) },
            pay() {}
        },
        34: {
            title: "LP Earn IV",
            description: "+10 generation base",
            currencyLayer: "G",
            currencyInternalName: "gps",
            currencyDisplayName() { return "GPS" },
            unlocked() { return hasUpgrade("G", 33) },
            pay() {}
        },
        35: {
            title: "LP Earn V",
            description: "+15 generation base",
            currencyLayer: "G",
            currencyInternalName: "gps",
            currencyDisplayName() { return "GPS" },
            unlocked() { return hasUpgrade("G", 34) },
            pay() {}
        },
        36: {
            title: "LP Earn VI",
            description: "+36 generation base",
            currencyLayer: "G",
            currencyInternalName: "gps",
            currencyDisplayName() { return "GPS" },
            unlocked() { return hasUpgrade("G", 35) },
            pay() {}
        },
        41: {
            title: "A Earn I",
            description: "+10 generation base",
            currencyLayer: "G",
            currencyInternalName: "gps",
            currencyDisplayName() { return "GPS" },
            unlocked() { return challengeCompletions("G", 12) >= 2 },
            pay() {}
        },
        42: {
            title: "A Earn II",
            description: "+20 generation base",
            currencyLayer: "G",
            currencyInternalName: "gps",
            currencyDisplayName() { return "GPS" },
            unlocked() { return hasUpgrade("G", 41) },
            pay() {}
        },
        43: {
            title: "A Earn III",
            description: "+50 generation base",
            currencyLayer: "G",
            currencyInternalName: "gps",
            currencyDisplayName() { return "GPS" },
            unlocked() { return hasUpgrade("G", 42) },
            pay() {}
        },
        44: {
            title: "A Earn IV",
            description: "+100 generation base",
            currencyLayer: "G",
            currencyInternalName: "gps",
            currencyDisplayName() { return "GPS" },
            unlocked() { return hasUpgrade("G", 43) },
            pay() {}
        },
        45: {
            title: "A Earn V",
            description: "+150 generation base",
            currencyLayer: "G",
            currencyInternalName: "gps",
            currencyDisplayName() { return "GPS" },
            unlocked() { return hasUpgrade("G", 44) },
            pay() {}
        },
        46: {
            title: "A Earn VI",
            description: "+100000 generation base",
            currencyLayer: "G",
            currencyInternalName: "gps",
            currencyDisplayName() { return "GPS" },
            unlocked() { return hasUpgrade("G", 45) },
            pay() {}
        },
        51: {
            title: "& Earn I",
            description: "+100 generation base",
            currencyLayer: "G",
            currencyInternalName: "gps",
            currencyDisplayName() { return "GPS" },
            unlocked() { return challengeCompletions("G", 13) >= 2 },
            pay() {}
        },
        52: {
            title: "& Earn II",
            description: "+200 generation base",
            currencyLayer: "G",
            currencyInternalName: "gps",
            currencyDisplayName() { return "GPS" },
            unlocked() { return hasUpgrade("G", 51) },
            pay() {}
        },
        53: {
            title: "& Earn III",
            description: "+500 generation base",
            currencyLayer: "G",
            currencyInternalName: "gps",
            currencyDisplayName() { return "GPS" },
            unlocked() { return hasUpgrade("G", 52) },
            pay() {}
        },
        54: {
            title: "& Earn IV",
            description: "+1000 generation base",
            currencyLayer: "G",
            currencyInternalName: "gps",
            currencyDisplayName() { return "GPS" },
            unlocked() { return hasUpgrade("G", 53) },
            pay() {}
        },
        55: {
            title: "& Earn V",
            description: "+1500 generation base",
            currencyLayer: "G",
            currencyInternalName: "gps",
            currencyDisplayName() { return "GPS" },
            unlocked() { return hasUpgrade("G", 54) },
            pay() {}
        },
        56: {
            title: "& Earn VI",
            description: "+2000 generation base ",
            currencyLayer: "G",
            currencyInternalName: "gps",
            currencyDisplayName() { return "GPS" },
            unlocked() { return hasUpgrade("G", 55) },
            pay() {}
        },
        61: {
            title: "B Earn I",
            description: "+1000 generation base",
            currencyLayer: "G",
            currencyInternalName: "gps",
            currencyDisplayName() { return "GPS" },
            unlocked() { return challengeCompletions("G", 14) >= 2 },
            pay() {}
        },
        62: {
            title: "B Earn II",
            description: "+2000 generation base",
            currencyLayer: "G",
            currencyInternalName: "gps",
            currencyDisplayName() { return "GPS" },
            unlocked() { return hasUpgrade("G", 61) },
            pay() {}
        },
        63: {
            title: "B Earn III",
            description: "+5000 generation base",
            currencyLayer: "G",
            currencyInternalName: "gps",
            currencyDisplayName() { return "GPS" },
            unlocked() { return hasUpgrade("G", 62) },
            pay() {}
        },
        64: {
            title: "B Earn IV",
            description: "+10000 generation base",
            currencyLayer: "G",
            currencyInternalName: "gps",
            currencyDisplayName() { return "GPS" },
            unlocked() { return hasUpgrade("G", 63) },
            pay() {}
        },
        65: {
            title: "B Earn V",
            description: "+15000 generation base",
            currencyLayer: "G",
            currencyInternalName: "gps",
            currencyDisplayName() { return "GPS" },
            unlocked() { return hasUpgrade("G", 64) },
            pay() {}
        },
        66: {
            title: "B Earn VI",
            description: "+1000000 generation base ",
            currencyLayer: "G",
            currencyInternalName: "gps",
            currencyDisplayName() { return "GPS" },
            unlocked() { return hasUpgrade("G", 65) },
            pay() {}
        },
        71: {
            title: "C Earn I",
            description: "1.1x generation base",
            currencyLayer: "G",
            currencyInternalName: "gps",
            currencyDisplayName() { return "GPS" },
            unlocked() { return challengeCompletions("G", 15) >= 2 },
            pay() {}
        },
        72: {
            title: "C Earn II",
            description: "1.2x generation base",
            currencyLayer: "G",
            currencyInternalName: "gps",
            currencyDisplayName() { return "GPS" },
            unlocked() { return hasUpgrade("G", 71) },
            pay() {}
        },
        73: {
            title: "C Earn III",
            description: "1.3x generation base",
            currencyLayer: "G",
            currencyInternalName: "gps",
            currencyDisplayName() { return "GPS" },
            unlocked() { return hasUpgrade("G", 72) },
            pay() {}
        },
        74: {
            title: "C Earn IV",
            description: "1.4x generation base",
            currencyLayer: "G",
            currencyInternalName: "gps",
            currencyDisplayName() { return "GPS" },
            unlocked() { return hasUpgrade("G", 73) },
            pay() {}
        },
        75: {
            title: "C Earn V",
            description: "1.5x generation base",
            currencyLayer: "G",
            currencyInternalName: "gps",
            currencyDisplayName() { return "GPS" },
            unlocked() { return hasUpgrade("G", 74) },
            pay() {}
        },
        76: {
            title: "C Earn VI",
            description: "2x generation base",
            currencyLayer: "G",
            currencyInternalName: "gps",
            currencyDisplayName() { return "GPS" },
            unlocked() { return hasUpgrade("G", 75) },
            pay() {}
        },
        81: {
            title: "D Earn I",
            description: "1.2x generation base",
            currencyLayer: "G",
            currencyInternalName: "gps",
            currencyDisplayName() { return "GPS" },
            unlocked() { return challengeCompletions("G", 16) >= 1 },
            pay() {}
        },
        82: {
            title: "D Earn II",
            description: "1.4x generation base",
            currencyLayer: "G",
            currencyInternalName: "gps",
            currencyDisplayName() { return "GPS" },
            unlocked() { return hasUpgrade("G", 81) },
            pay() {}
        },
        83: {
            title: "D Earn III",
            description: "1.6x generation base",
            currencyLayer: "G",
            currencyInternalName: "gps",
            currencyDisplayName() { return "GPS" },
            unlocked() { return hasUpgrade("G", 82) },
            pay() {}
        },
        84: {
            title: "D Earn IV",
            description: "1.8x generation base",
            currencyLayer: "G",
            currencyInternalName: "gps",
            currencyDisplayName() { return "GPS" },
            unlocked() { return hasUpgrade("G", 83) },
            pay() {}
        },
        85: {
            title: "D Earn V",
            description: "2x generation base",
            currencyLayer: "G",
            currencyInternalName: "gps",
            currencyDisplayName() { return "GPS" },
            unlocked() { return hasUpgrade("G", 84) },
            pay() {}
        },

        86: {
            title: "D Earn VI",
            description: "4x generation base",
            
            currencyLayer: "G",
            currencyInternalName: "gps",
            currencyDisplayName() {return "GPS"},
            unlocked() {return hasUpgrade("G",85)},
            pay() {}
        },

        91: {
            title: "E Earn I",
            description: "1.5x generation base",
            
            currencyLayer: "G",
            currencyInternalName: "gps",
            currencyDisplayName() {return "GPS"},
            unlocked() {return challengeCompletions("G", 21) >= 2 },
            pay() {}
        },
        92: {
            title: "E Earn II",
            description: "2x generation base",
            
            currencyLayer: "G",
            currencyInternalName: "gps",
            currencyDisplayName() {return "GPS"},
            unlocked() {return hasUpgrade("G", 91)},
            pay() {}
        },
        93: {
            title: "E Earn III",
            description: "2.5x generation base",
            
            currencyLayer: "G",
            currencyInternalName: "gps",
            currencyDisplayName() {return "GPS"},
            unlocked() {return hasUpgrade("G",92)},
            pay() {}
        },
        94: {
            title: "E Earn IV",
            description: "3x generation base",
            
            currencyLayer: "G",
            currencyInternalName: "gps",
            currencyDisplayName() {return "GPS"},
            unlocked() {return hasUpgrade("G",93)},
            pay() {}
        },
        95: {
            title: "E Earn V",
            description: "3.5x generation base",
            
            currencyLayer: "G",
            currencyInternalName: "gps",
            currencyDisplayName() {return "GPS"},
            unlocked() {return hasUpgrade("G",94)},
            pay() {}
        },
        96: {
            title: "E Earn VI",
            description: "10x generation base",
            
            currencyLayer: "G",
            currencyInternalName: "gps",
            currencyDisplayName() {return "GPS"},
            unlocked() {return hasUpgrade("G",95)},
            pay() {}
        },

        101: {
            title: "F Earn I",
            description: "100x generation base",
            
            currencyLayer: "G",
            currencyInternalName: "gps",
            currencyDisplayName() {return "GPS"},
            unlocked() {return challengeCompletions("G", 22) >= 2 },
            pay() {}
        },
        102: {
            title: "F Earn II",
            description: "200x generation base",
            
            currencyLayer: "G",
            currencyInternalName: "gps",
            currencyDisplayName() {return "GPS"},
            unlocked() {return hasUpgrade("G", 101)},
            pay() {}
        },
        103: {
            title: "F Earn III",
            description: "300x generation base",
            
            currencyLayer: "G",
            currencyInternalName: "gps",
            currencyDisplayName() {return "GPS"},
            unlocked() {return hasUpgrade("G",102)},
            pay() {}
        },
        104: {
            title: "F Earn IV",
            description: "400x generation base",
            
            currencyLayer: "G",
            currencyInternalName: "gps",
            currencyDisplayName() {return "GPS"},
            unlocked() {return hasUpgrade("G",103)},
            pay() {}
        },
        105: {
            title: "F Earn V",
            description: "500x generation base",
            
            currencyLayer: "G",
            currencyInternalName: "gps",
            currencyDisplayName() {return "GPS"},
            unlocked() {return hasUpgrade("G",104)},
            pay() {}
        },
        106: {
            title: "F Earn VI",
            description: "1000x generation base",
            
            currencyLayer: "G",
            currencyInternalName: "gps",
            currencyDisplayName() {return "GPS"},
            unlocked() {return hasUpgrade("G",105)},
            pay() {}
        },

    },
    milestones: {
       
    },
    bars: {
        lp: {
            direction: RIGHT,
            width: 500,
            height: 50,
            display() {return (player.G.generators.lp.power.sub(player.G.generators.lp.level.times(player.G.generators.lp.req)).div(player.G.generators.lp.req)).times(100).floor()+"%"+" //// Level: "+ player.G.generators.lp.level},
            progress() {return player.G.generators.lp.power.sub(player.G.generators.lp.level.times(player.G.generators.lp.req)).div(player.G.generators.lp.req)},
            fillStyle() {
                return {"background": "grey"}
            },
            unlocked() {
                return hasChallenge("G", 11)
            }
        },
        a: {
            direction: RIGHT,
            width: 500,
            height: 50,
            display() {return (player.G.generators.a.power.sub(player.G.generators.a.level.times(player.G.generators.a.req)).div(player.G.generators.a.req)).times(100).floor()+"%"+" //// Level: "+ player.G.generators.a.level},
            progress() {return player.G.generators.a.power.sub(player.G.generators.a.level.times(player.G.generators.a.req)).div(player.G.generators.a.req)},
            fillStyle() {
                return {"background": tmp.A.color}
            },
            unlocked() {
                return hasChallenge("G", 12)
            }
        },
        "&": {
            direction: RIGHT,
            width: 500,
            height: 50,
            display() {return (player.G.generators["&"].power.sub(player.G.generators["&"].level.times(player.G.generators["&"].req)).div(player.G.generators["&"].req)).times(100).floor()+"%"+" //// Level: "+ player.G.generators["&"].level},
            progress() {return player.G.generators["&"].power.sub(player.G.generators["&"].level.times(player.G.generators["&"].req)).div(player.G.generators["&"].req)},
            fillStyle() {
                return {"background": tmp["&"].color}
            },
            unlocked() {
                return hasChallenge("G", 13)
            }
        },
        b: {
            direction: RIGHT,
            width: 500,
            height: 50,
            display() {return (player.G.generators.b.power.sub(player.G.generators.b.level.times(player.G.generators.b.req)).div(player.G.generators.b.req)).times(100).floor()+"%"+" //// Level: "+ player.G.generators.b.level},
            progress() {return player.G.generators.b.power.sub(player.G.generators.b.level.times(player.G.generators.b.req)).div(player.G.generators.b.req)},
            fillStyle() {
                return {"background": tmp.B.color}
            },
            unlocked() {
                return hasChallenge("G", 14)
            }
        },
        c: {
            direction: RIGHT,
            width: 500,
            height: 50,
            display() {return (player.G.generators.c.power.sub(player.G.generators.c.level.times(player.G.generators.c.req)).div(player.G.generators.c.req)).times(100).floor()+"%"+" //// Level: "+ player.G.generators.c.level},
            progress() {return player.G.generators.c.power.sub(player.G.generators.c.level.times(player.G.generators.c.req)).div(player.G.generators.c.req)},
            fillStyle() {
                return {"background": tmp.C.color}
            },
            unlocked() {
                return hasChallenge("G", 15)
            }
        },
        d: {
            direction: RIGHT,
            width: 500,
            height: 50,
            display() {return (player.G.generators.d.power.sub(player.G.generators.d.level.times(player.G.generators.d.req)).div(player.G.generators.d.req)).times(100).floor()+"%"+" //// Level: "+ player.G.generators.d.level},
            progress() {return player.G.generators.d.power.sub(player.G.generators.d.level.times(player.G.generators.d.req)).div(player.G.generators.d.req)},
            fillStyle() {
                return {"background": tmp.D.color}
            },
            unlocked() {
                return hasChallenge("G", 16)
            }
        },
        e: {
            direction: RIGHT,
            width: 500,
            height: 50,
            display() {return (player.G.generators.e.power.sub(player.G.generators.e.level.times(player.G.generators.e.req)).div(player.G.generators.e.req)).times(100).floor()+"%"+" //// Level: "+ player.G.generators.e.level},
            progress() {return player.G.generators.e.power.sub(player.G.generators.e.level.times(player.G.generators.e.req)).div(player.G.generators.e.req)},
            fillStyle() {
                return {"background": tmp.E.color}
            },
            unlocked() {
                return hasChallenge("G", 21)
            }
        },
        f: {
            direction: RIGHT,
            width: 500,
            height: 50,
            display() {return (player.G.generators.f.power.sub(player.G.generators.f.level.times(player.G.generators.f.req)).div(player.G.generators.f.req)).times(100).floor()+"%"+" //// Level: "+ player.G.generators.f.level},
            progress() {return player.G.generators.f.power.sub(player.G.generators.f.level.times(player.G.generators.f.req)).div(player.G.generators.f.req)},
            fillStyle() {
                return {"background": tmp.F.color}
            },
            unlocked() {
                return hasChallenge("G", 22)
            }
        },
    },
    buyables: {
        11: {
            title: "Generator LP",
            description() {
                return ""
            },
            purchaseLimit() {
                let limit = new Decimal(1)

                return limit.floor()
            },
            unlocked() {return hasChallenge("G", 11)},
            cost(x) {
                return x
            },
            display() {
                if (this.purchaseLimit()) {
                    return ""+this.description()+"<br>Cost: " + format(this.cost()) +" G<br>Bought: " + getBuyableAmount(this.layer, this.id) + "/"+format(this.purchaseLimit())
                }
                else {
                    return ""+this.description()+"<br>Cost: " + format(this.cost()) + "G<br>Bought: " + getBuyableAmount(this.layer, this.id)
                }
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
                let eff = new Decimal(x)
                return eff
            },
            style() {
                return {
                    "height": "100px"
                }
            }
        },
        12: {
            title: "Generator A",
            description() {
                return ""
            },
            purchaseLimit() {
                let limit = new Decimal(1)

                return limit.floor()
            },
            unlocked() {return hasChallenge("G", 12)},
            cost(x) {
                return x
            },
            display() {
                if (this.purchaseLimit()) {
                    return ""+this.description()+"<br>Cost: " + format(this.cost()) +" G<br>Bought: " + getBuyableAmount(this.layer, this.id) + "/"+format(this.purchaseLimit())
                }
                else {
                    return ""+this.description()+"<br>Cost: " + format(this.cost()) + "G<br>Bought: " + getBuyableAmount(this.layer, this.id)
                }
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
                let eff = new Decimal(x)
                return eff
            },
            style() {
                return {
                    "height": "100px"
                }
            }
        },
        13: {
            title: "Generator &",
            description() {
                return ""
            },
            purchaseLimit() {
                let limit = new Decimal(1)

                return limit.floor()
            },
            unlocked() {return hasChallenge("G", 13)},
            cost(x) {
                return x
            },
            display() {
                if (this.purchaseLimit()) {
                    return ""+this.description()+"<br>Cost: " + format(this.cost()) +" G<br>Bought: " + getBuyableAmount(this.layer, this.id) + "/"+format(this.purchaseLimit())
                }
                else {
                    return ""+this.description()+"<br>Cost: " + format(this.cost()) + "G<br>Bought: " + getBuyableAmount(this.layer, this.id)
                }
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
                let eff = new Decimal(x)
                return eff
            },
            style() {
                return {
                    "height": "100px"
                }
            }
        },
        14: {
            title: "Generator B",
            description() {
                return ""
            },
            purchaseLimit() {
                let limit = new Decimal(1)

                return limit.floor()
            },
            unlocked() {return hasChallenge("G", 14)},
            cost(x) {
                return x
            },
            display() {
                if (this.purchaseLimit()) {
                    return ""+this.description()+"<br>Cost: " + format(this.cost()) +" G<br>Bought: " + getBuyableAmount(this.layer, this.id) + "/"+format(this.purchaseLimit())
                }
                else {
                    return ""+this.description()+"<br>Cost: " + format(this.cost()) + "G<br>Bought: " + getBuyableAmount(this.layer, this.id)
                }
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
                let eff = new Decimal(x)
                return eff
            },
            style() {
                return {
                    "height": "100px"
                }
            }
        },
        15: {
            title: "Generator C",
            description() {
                return ""
            },
            purchaseLimit() {
                let limit = new Decimal(1)

                return limit.floor()
            },
            unlocked() {return hasChallenge("G", 15)},
            cost(x) {
                return x
            },
            display() {
                if (this.purchaseLimit()) {
                    return ""+this.description()+"<br>Cost: " + format(this.cost()) +" G<br>Bought: " + getBuyableAmount(this.layer, this.id) + "/"+format(this.purchaseLimit())
                }
                else {
                    return ""+this.description()+"<br>Cost: " + format(this.cost()) + "G<br>Bought: " + getBuyableAmount(this.layer, this.id)
                }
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
                let eff = new Decimal(x)
                return eff
            },
            style() {
                return {
                    "height": "100px"
                }
            }
        },
        16: {
            title: "Generator D",
            description() {
                return ""
            },
            purchaseLimit() {
                let limit = new Decimal(1)

                return limit.floor()
            },
            unlocked() {return hasChallenge("G", 16)},
            cost(x) {
                return x
            },
            display() {
                if (this.purchaseLimit()) {
                    return ""+this.description()+"<br>Cost: " + format(this.cost()) +" G<br>Bought: " + getBuyableAmount(this.layer, this.id) + "/"+format(this.purchaseLimit())
                }
                else {
                    return ""+this.description()+"<br>Cost: " + format(this.cost()) + "G<br>Bought: " + getBuyableAmount(this.layer, this.id)
                }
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
                let eff = new Decimal(x)
                return eff
            },
            style() {
                return {
                    "height": "100px"
                }
            }
        },
        21: {
            title: "Generator E",
            description() {
                return ""
            },
            purchaseLimit() {
                let limit = new Decimal(1)

                return limit.floor()
            },
            unlocked() {return hasChallenge("G", 21)},
            cost(x) {
                return x
            },
            display() {
                if (this.purchaseLimit()) {
                    return ""+this.description()+"<br>Cost: " + format(this.cost()) +" G<br>Bought: " + getBuyableAmount(this.layer, this.id) + "/"+format(this.purchaseLimit())
                }
                else {
                    return ""+this.description()+"<br>Cost: " + format(this.cost()) + "G<br>Bought: " + getBuyableAmount(this.layer, this.id)
                }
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
                let eff = new Decimal(x)
                return eff
            },
            style() {
                return {
                    "height": "100px"
                }
            }
        },
        22: {
            title: "Generator F",
            description() {
                return ""
            },
            purchaseLimit() {
                let limit = new Decimal(1)

                return limit.floor()
            },
            unlocked() {return hasChallenge("G", 22)},
            cost(x) {
                return x
            },
            display() {
                if (this.purchaseLimit()) {
                    return ""+this.description()+"<br>Cost: " + format(this.cost()) +" G<br>Bought: " + getBuyableAmount(this.layer, this.id) + "/"+format(this.purchaseLimit())
                }
                else {
                    return ""+this.description()+"<br>Cost: " + format(this.cost()) + "G<br>Bought: " + getBuyableAmount(this.layer, this.id)
                }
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
                let eff = new Decimal(x)
                return eff
            },
            style() {
                return {
                    "height": "100px"
                }
            }
        },
    },
    infoboxes: {
        generator: {
            title: "Generators",
            body: "Generators produce multipliers based on generated level. <br>Their gain starts to diminish at around 3000 levels",
        },
        gps: {
            title: "GPS",
            body: "GPS (Generator Power Score) is the product of all generator power. <br>GPS upgrades are free. <br>Getting 56 G upgrades (anti generator and gps upgrades) gives a ^"+format(player ? player.G.expgps : 1)+" boost to GPS",
        }
    },
    challenges: {
        11: {
            name: "Generator LP",
            challengeDescription() { 
                let x
                if (inChallenge("G", 11)) {
                    x = "LP gain is exponentially dividing every tick <br>Currently: /"+format(player.G.anti.lp)
                }
                else {
                    x = "LP gain is exponentially dividing every tick (scales with challenge completions)"
                }

                return x+"<br>"+challengeCompletions("G",this.id)+"/"+this.completionLimit
            },
            goalDescription() {
                if (challengeCompletions(this.layer, this.id) == 0) {
                    return "Get 10 LP"
                }
                else if (challengeCompletions(this.layer, this.id) == 1) {
                    return "Get 1000 A"
                }
                else if (challengeCompletions(this.layer, this.id) == 2) {
                    return "Get 50 B"
                }
                else if (challengeCompletions(this.layer, this.id) == 3) {
                    return "Get 1 C"
                }
                else if (challengeCompletions(this.layer, this.id) == 4) {
                    return "Get 1e25 LP"
                }
            },
            canComplete(){
                if (challengeCompletions(this.layer, this.id) == 0) {
                    return player.points.gte(9.996)
                }
                else if (challengeCompletions(this.layer, this.id) == 1) {
                    return player.A.points.gte(1000)
                }
                else if (challengeCompletions(this.layer, this.id) == 2) {
                    return player.B.points.gte(50)
                }
                else if (challengeCompletions(this.layer, this.id) == 3) {
                    return player.C.points.gte(1) || hasUpgrade("C", 11)
                }
                else if (challengeCompletions(this.layer, this.id) == 4) {
                    return player.points.gte(1e25)
                }
            },
            unlocked() { 
                return (hasUpgrade("G", 11) ) 
            },
            rewardEffect() {
                return new Decimal(2)
            },
            inChallengeEffect() {
                return new Decimal(4)
            },
            currencyDisplayName: "points",
            completionLimit: 5,
            rewardDescription() {
                let x
                if (challengeCompletions("G",11) == 0) {
                    x = "Unlock the LP generator"
                }
                else {
                    x = "LP generator is better"
                }

                if (challengeCompletions("G", 11) == 2) {
                    x += " and unlock Generator Power Score (GPS)"
                }
                return x
            },
            onEnter() {
                player.points = player.points
            }

        },
        12: {
            name: "Generator A",
            challengeDescription() { 
                let x = "B-F divides LP gain by alot but A boosts LP (scales with challenge)"

                return x+"<br>"+challengeCompletions("G",this.id)+"/"+this.completionLimit
            },
            goalDescription() {
                return "Get "+format(new Decimal(1e25).times(new Decimal(1e8).pow(challengeCompletions(this.layer, this.id)).add(1)))+" LP"
            },
            canComplete(){
                return player.points.gte(new Decimal(1e25).times(new Decimal(1e8).pow(challengeCompletions(this.layer, this.id)).add(1)))
            },
            unlocked() { 
                return (hasUpgrade("G", 12)) 
            },
            rewardEffect() {
                return new Decimal(2)
            },
            inChallengeEffect() {
                return new Decimal(4)
            },
            currencyDisplayName: "points",
            completionLimit: 5,
            rewardDescription() {
                let x
                if (challengeCompletions("G",12) == 0) {
                    x = "Unlock the A generator"
                }
                else {
                    x = "A generator is better"
                }
                return x
            },
            onEnter() {
                player.points = player.points
            }
        },
        13: {
            name: "Generator &",
            challengeDescription() { 
                if (true) {
                    let x = "You lose A upgrades around every second, having anyting above A and below G erases point generation and A is not automated for obvious reasons but the first 2 rows of A upgrades with effects caps are squared"

                    return x+"<br>"+challengeCompletions("G",this.id)+"/"+this.completionLimit
                }
            },
            goalDescription() {
                return "Get "+format(new Decimal(1e30).times(new Decimal(1e2).pow(challengeCompletions(this.layer, this.id))).add(1))+" LP"
            },
            canComplete(){
                return player.points.gte(new Decimal(1e30).times(new Decimal(1e2).pow(challengeCompletions(this.layer, this.id))).add(1))
            },
            unlocked() { 
                return (hasUpgrade("G", 13)) 
            },
            rewardEffect() {
                return new Decimal(2)
            },
            inChallengeEffect() {
                return new Decimal(4)
            },
            currencyDisplayName: "points",
            completionLimit: 5,
            rewardDescription() {
                let x
                if (challengeCompletions("G",13) == 0) {
                    x = "Unlock the & generator"
                }
                else {
                    x = "& generator is better"
                }
                return x
            },
            onEnter() {},
            onExit() {
                
            }
        },
        14: {
            name: "Generator B",
            challengeDescription() { 
                if (true) {
                    let x = "LP is ^0.05, A is ^0.1 and B is /4 but unlock a new B buyable, having anything over B and below G erases point generation and the B generator does not work inside this challenge"

                    return x+"<br>"+challengeCompletions("G",this.id)+"/"+this.completionLimit
                }
            },
            goalDescription() {
                return "Get "+format(new Decimal(1500).pow(new Decimal(challengeCompletions(this.layer, this.id)).div(4).add(1)))+" LP"
            },
            canComplete(){
                return player.points.gte(new Decimal(1500).pow(new Decimal(challengeCompletions(this.layer, this.id)).div(4).add(1)))
            },
            unlocked() { 
                return (hasUpgrade("G", 14)) 
            },
            rewardEffect() {
                return new Decimal(2)
            },
            inChallengeEffect() {
                return new Decimal(4)
            },
            currencyDisplayName: "points",
            completionLimit: 5,
            rewardDescription() {
                let x
                if (challengeCompletions("G",14) == 0) {
                    x = "Unlock the B generator"
                }
                else {
                    x = "B generator is better"
                }
                return x
            },
            onEnter() {
                setBuyableAmount("B",21,new Decimal(0))
            },
            onExit() {
                setBuyableAmount("B",21,new Decimal(0))
            }
        },
        15: {
            name: "Generator C",
            challengeDescription() { 
                if (true) {
                    let x
                    if (inChallenge("I", 15)) {
                        x = "All C challenges at once but the B layer effect is 1.1^effect (capped at 1e150). B requires 1.5e5 A"
                    }
                    else {
                        x = "All C challenges at once but the B layer effect is 1.1^effect (capped at 1e150)"  
                    }

                    

                    if (challengeCompletions(this.layer, this.id) == 4){
                        if (inChallenge("I", 15)) {
                            x = "All C challenges at once but the B layer effect is 1.1^effect (capped at 1e500) B requires 1.5e5 A"  
                        }
                        else {
                            x = "All C challenges at once but the B layer effect is 1.1^effect (capped at 1e500)"
                        }
                    }
                    return x+"<br>"+challengeCompletions("G",this.id)+"/"+this.completionLimit
                }
            },
            goalDescription() {
                if (challengeCompletions(this.layer, this.id) == 0) {
                    if (inChallenge("I", 15)) {
                        return "Get 10 LP"
                    }
                    else {
                        return "Get 1e26 LP"
                    }
                }
                else if (challengeCompletions(this.layer, this.id) == 1) {
                    if (inChallenge("I", 15)) {
                        return "Get 10 A"
                    }
                    else {
                        return "Get 1e50 A"
                    }
                }
                else if (challengeCompletions(this.layer, this.id) == 2) {
                    return "Get 1.5e6 B"
                }
                else if (challengeCompletions(this.layer, this.id) == 3) {
                    return "Beat Chopped Point Count and Cut A Generation"
                }
                else if (challengeCompletions(this.layer, this.id) == 4) {
                    return "Get 1 C"
                }
            },
            canComplete(){
                if (challengeCompletions(this.layer, this.id) == 0) {
                    if (inChallenge("I", 15)) {
                        return player.points.gte(10)
                    }
                    else {
                        return player.points.gte(1e26)
                    }
                }
                else if (challengeCompletions(this.layer, this.id) == 1) {
                    if (inChallenge("I", 15)) {
                        return player.A.points.gte(10)
                    }
                    else {
                        return player.A.points.gte(1e50)
                    }
                    
                }
                else if (challengeCompletions(this.layer, this.id) == 2) {
                    return player.B.points.gte(1.5e6)
                }
                else if (challengeCompletions(this.layer, this.id) == 3) {
                    return hasChallenge("C", 11) && hasChallenge("C", 12)
                }
                else if (challengeCompletions(this.layer, this.id) == 4) {
                    return player.C.total.gte(1)
                }
            },
            unlocked() { 
                return (hasUpgrade("G", 15)) 
            },
            rewardEffect() {
                return new Decimal(2)
            },
            inChallengeEffect() {
                return new Decimal(4)
            },
            currencyDisplayName: "points",
            completionLimit: 5,
            rewardDescription() {
                let x
                if (challengeCompletions("G",14) == 0) {
                    x = "Unlock the C generator"
                }
                else {
                    x = "C generator is better"
                }
                return x
            },
            onEnter() {
            },
            onExit() {
            }
        },
        16: {
            name: "Generator D",
            challengeDescription() { 
                if (true) {
                    let x = "Game speed is slowly lost over time"

                    return x+"<br>"+challengeCompletions("G",this.id)+"/"+this.completionLimit
                }
            },
            goalDescription() {
                return "Get "+format(new Decimal(1e100).times(new Decimal(1e33).pow(new Decimal(challengeCompletions(this.layer, this.id)))))+" LP"
            },
            canComplete(){
                return player.points.gte(new Decimal(1e100).times(new Decimal(1e33).pow(new Decimal(challengeCompletions(this.layer, this.id)))))
            },
            unlocked() { 
                return (hasUpgrade("G", 16)) 
            },
            rewardEffect() {
                return new Decimal(2)
            },
            inChallengeEffect() {
                return new Decimal(4)
            },
            currencyDisplayName: "points",
            completionLimit: 5,
            rewardDescription() {
                let x
                if (challengeCompletions("G",16) == 0) {
                    x = "Unlock the D generator"
                }
                else {
                    x = "D generator is better (gps is unlocked at 1)"
                }
                return x
            },
            onEnter() {

            },
            onExit() {

            }
        },
        21: {
            name: "Generator E",
            challengeDescription() { 
                if (true) {
                    let x = "Start with 100 E, then all gain boosts below E are disabled except energizer, you cant earn F, E auto upgrade is disabled, E is based of LP and perpetual energy is disabled"

                    return x+"<br>"+challengeCompletions("G",this.id)+"/"+this.completionLimit
                }
            },
            goalDescription() {
                return "Get "+format(new Decimal(1e9).times(new Decimal(1.5).pow(new Decimal(challengeCompletions(this.layer, this.id)))))+" LP"
            },
            canComplete(){
                return player.points.gte(new Decimal(1e9).times(new Decimal(1.5).pow(new Decimal(challengeCompletions(this.layer, this.id)))))
            },
            unlocked() { 
                return (hasUpgrade("G", 21)) 
            },
            rewardEffect() {
                return new Decimal(2)
            },
            inChallengeEffect() {
                return new Decimal(4)
            },
            currencyDisplayName: "points",
            completionLimit: 5,
            rewardDescription() {
                let x
                if (challengeCompletions("G",14) == 0) {
                    x = "Unlock the E generator"
                }
                else {
                    x = "E generator is better"
                }
                return x
            },
            onEnter() {
                player.E.points = new Decimal(100)
            },
            onExit() {

            }
        },
        22: {
            name: "Generator F",
            challengeDescription() { 
                let x
                if (inChallenge("G", 22)) {
                    x = "LP gain is ^0.25 but F product boost LP, you start with 1 F <br>Currently: "+format(new Decimal("15").pow(player.F.product.add(1).log(2.5).add(1)))+"x"
                }
                else {
                    x = "LP gain is ^0.25 but F product boost LP, you start with 1 F"
                }

                return x+"<br>"+challengeCompletions("G",this.id)+"/"+this.completionLimit
            },
            goalDescription() {
                return "Get "+new Decimal(1e30).times(new Decimal(1e5).pow(new Decimal(challengeCompletions(this.layer, this.id))))+" LP"
            },
            canComplete(){
                return player.points.gte(new Decimal(1e30).times(new Decimal(1e5).pow(new Decimal(challengeCompletions(this.layer, this.id)))))
            },
            unlocked() { 
                return (hasUpgrade("G", 22) ) 
            },
            rewardEffect() {
                return new Decimal(2)
            },
            inChallengeEffect() {
                return new Decimal(4)
            },
            currencyDisplayName: "points",
            completionLimit: 5,
            rewardDescription() {
                let x
                if (challengeCompletions("G",11) == 0) {
                    x = "Unlock the F generator"
                }
                else {
                    x = "F generator is better"
                }
                return x
            },
            onEnter() {
                addPoints("F", 1)
            }

        },
    },
    tabFormat: {
        "Main": {
            content: [
                "main-display",
                "blank",
                "prestige-button",
                "blank",
                ["upgrades",[1,2]],

            ],
    
            unlocked() {return true}
        },
        "Generators": {
            content: [
                "main-display",
                "blank",
                "prestige-button",
                ["infobox", "generator"],
                "blank",
                ["display-text", function() { 
                    return 'Your LP generator has generated <h2 style="color: ' + "grey" + +'; text-shadow: 0px 0px 10px ' + "grey" + '; display: inline;"> ' + format(player.G.generators.lp.effect(player.G.generators.lp.level))+'x</h2> LP multiplier';
                }],
                ["buyable", [11]],
                ["bar", "lp"],
                "blank",
                ["display-text", function() { 
                    return 'Your A generator has generated <h2 style="color: ' + tmp.A.color + +'; text-shadow: 0px 0px 10px ' + tmp.A.color + '; display: inline;"> ' + format(player.G.generators.a.effect(player.G.generators.a.level))+'x</h2> A multiplier';
                }],
                ["buyable", [12]],
                ["bar", "a"],
                "blank",
                ["display-text", function() { 
                    return 'Your & generator has generated <h2 style="color: ' + tmp["&"].color + +'; text-shadow: 0px 0px 10px ' + tmp["&"].color + '; display: inline;"> ' + format(player.G.generators["&"].effect(player.G.generators["&"].level))+'x</h2> & multiplier';
                }],
                ["buyable", [13]],
                ["bar", "&"],
                "blank",
                ["display-text", function() { 
                    return 'Your B generator has generated <h2 style="color: ' + tmp.B.color + +'; text-shadow: 0px 0px 10px ' + tmp.B.color + '; display: inline;"> ' + format(player.G.generators.b.effect(player.G.generators.b.level))+'x</h2> B multiplier';
                }],
                ["buyable", [14]],
                ["bar", "b"],
                "blank",
                ["display-text", function() { 
                    return 'Your C generator has generated <h2 style="color: ' + tmp.C.color + +'; text-shadow: 0px 0px 10px ' + tmp.C.color + '; display: inline;"> ' + format(player.G.generators.c.effect(player.G.generators.c.level))+'x</h2> C multiplier';
                }],
                ["buyable", [15]],
                ["bar", "c"],
                "blank",
                ["display-text", function() { 
                    return 'Your D generator has generated <h2 style="color: ' + tmp.D.color + +'; text-shadow: 0px 0px 10px ' + tmp.D.color + '; display: inline;"> ' + format(player.G.generators.d.effect(player.G.generators.d.level))+'x</h2> D multiplier';
                }],
                ["buyable", [16]],
                ["bar", "d"],
                "blank",
                ["display-text", function() { 
                    return 'Your E generator has generated <h2 style="color: ' + tmp.E.color + +'; text-shadow: 0px 0px 10px ' + tmp.E.color + '; display: inline;"> ' + format(player.G.generators.e.effect(player.G.generators.e.level))+'x</h2> E multiplier';
                }],
                ["buyable", [21]],
                ["bar", "e"],
                "blank",
                ["display-text", function() { 
                    return 'Your F generator has generated <h2 style="color: ' + tmp.F.color + +'; text-shadow: 0px 0px 10px ' + tmp.F.color + '; display: inline;"> ' + format(player.G.generators.f.effect(player.G.generators.f.level))+'x</h2> F product multiplier';
                }],
                ["buyable", [22]],
                ["bar", "f"],

            ],
    
            unlocked() {return hasUpgrade("G", 11)}
        },
        "Anti": {
            content: [
                "main-display",
                "blank",
                "prestige-button",
                "blank",
                "challenges",

            ],
    
            unlocked() {return hasUpgrade("G", 11)}
        },
        "GPS": {
            content: [
                "main-display",
                "blank",
                "prestige-button",
                "blank",
                ["display-text", function() { 
                    if (player.G.upgrades.length >= 56) {
                        return 'You have <h2 style="color: ' + tmp[this.layer].color + +'; text-shadow: 0px 0px 10px ' + tmp[this.layer].color + '; display: inline;"> ' + format(player.G.gps)+'</h2> GPS (Generator Power Score), which is original gps raised to <h2 style="color: ' + tmp[this.layer].color + +'; text-shadow: 0px 0px 10px ' + tmp[this.layer].color + '; display: inline;"> ^' + format(player.G.expgps)+'</h2>';
                    }
                    else {
                        return 'You have <h2 style="color: ' + tmp[this.layer].color + +'; text-shadow: 0px 0px 10px ' + tmp[this.layer].color + '; display: inline;"> ' + format(player.G.gps)+'</h2> GPS (Generator Power Score)'
                    }
                }],
                "blank",
                ["upgrades",[3,4,5,6,7,8,9,10]],
                "blank",
                ["infobox", "gps"]
                

            ],
    
            unlocked() {return challengeCompletions("G", 11) >= 3}
        },

    },
})


let layerG = {
    resetGen(gen) {
        Object.assign(player.G.generators[gen],layerG.startgen[gen])
    },
    startgen: {
        lp: {
            amt: new Decimal(0),
            level: new Decimal(0),
            power: new Decimal(0),

            //base earn
            base: new Decimal(1),

            // floor(power/req)
            req: new Decimal(100),

            //effect formula (level)
            effect(level) {
                let eff = level.add(1).pow(7.5)
                if (level.gte(100)) {
                    eff = new Decimal(100).add(1).pow(7.5).times(level.sub(100).pow(0.9).add(1))
                }
                return eff
            },

            unlocked() {
                return hasChallenge("G", 11)
            }
        },
        a: {
            amt: new Decimal(0),
            level: new Decimal(0),
            power: new Decimal(0),

            //base earn
            base: new Decimal(1),

            // floor(power/req)
            req: new Decimal(100),

            //effect formula (level)
            effect(level) {
                let eff = level.add(1).pow(6)
                if (level.gte(100)) {
                    eff = new Decimal(100).add(1).pow(6).times(level.sub(100).pow(0.5).add(1))
                }
                return eff
            },

            unlocked() {
                return hasChallenge("G", 12)
            }
        },
        "&": {
            amt: new Decimal(0),
            level: new Decimal(0),
            power: new Decimal(0),

            //base earn
            base: new Decimal(10),

            // floor(power/req)
            req: new Decimal(1000),

            //effect formula (level)
            effect(level) {
                let eff = level.add(1).pow(10)
                if (eff.gte(1e100)) {
                    eff = new Decimal(1e100).times(eff.div(1e100).pow(0.5).add(1))
                }
                return eff
            },

            unlocked() {
                return hasChallenge("G", 13)
            }
        },
        b: {
            amt: new Decimal(0),
            level: new Decimal(0),
            power: new Decimal(0),

            //base earn
            base: new Decimal(100),

            // floor(power/req)
            req: new Decimal(10000),

            //effect formula (level)
            effect(level) {
                let eff = level.add(1).pow(5)
                if (level.gte(100)) {
                    eff = new Decimal(100).add(1).pow(5).times(level.sub(100).pow(0.45).add(1))
                }
                return eff
            },

            unlocked() {
                return hasChallenge("G", 14)
            }
        },
        c: {
            amt: new Decimal(0),
            level: new Decimal(0),
            power: new Decimal(0),

            //base earn
            base: new Decimal(1000),

            // floor(power/req)
            req: new Decimal(100000),

            //effect formula (level)
            effect(level) {
                let eff = level.add(1).pow(2.5)
                if (level.gte(75)) {
                    eff = new Decimal(75).add(1).pow(2.5).times(level.sub(100).pow(0.90).add(1))
                }
                return eff
            },

            unlocked() {
                return hasChallenge("G", 15)
            }
        },
        d: {
            amt: new Decimal(0),
            level: new Decimal(0),
            power: new Decimal(0),

            //base earn
            base: new Decimal(10000),

            // floor(power/req)
            req: new Decimal(1000000),

            //effect formula (level)
            effect(level) {
                let eff = level.add(1).pow(2)
                if (level.gte(75)) {
                    eff = new Decimal(75).add(1).pow(2).times(level.sub(100).pow(0.90).add(1))
                }
                return eff
            },

            unlocked() {
                return hasChallenge("G", 16)
            }
        },
        e: {
            amt: new Decimal(0),
            level: new Decimal(0),
            power: new Decimal(0),

            //base earn
            base: new Decimal(1000000),

            // floor(power/req)
            req: new Decimal(10000000),

            //effect formula (level)
            effect(level) {
                let eff = level.add(1).pow(2)
                if (level.gte(1000)) {
                    eff = new Decimal(1000).add(1).pow(2).times(level.sub(100).pow(0.01).add(1))
                }
                return eff
            },

            unlocked() {
                return hasChallenge("G", 21)
            }
        },
        f: {
            amt: new Decimal(0),
            level: new Decimal(0),
            power: new Decimal(0),

            //base earn
            base: new Decimal(10000000),

            // floor(power/req)
            req: new Decimal(100000000),

            //effect formula (level)
            effect(level) {
                let eff = level.add(1).pow(1.5)
                if (level.gte(1000)) {
                    eff = new Decimal(1000).add(1).pow(1.5).times(level.sub(1000).pow(0.50).add(1))
                }
                return eff
            },

            unlocked() {
                return hasChallenge("G", 22)
            }
        },
    }
}

