addLayer("F", {
    name: "F", // This is optional, only used in a few places, If absent it just uses the layer id.
    symbol: "F", // This appears on the layer's node. Default is the id with the first letter capitalized
    position: 0, // Horizontal position within a row. By default it uses the layer id and sorts in alphabetical order
    startData() { return {
        unlocked: true,
		points: new Decimal(0),
        product: new Decimal(0),
        productname: "",
        generation: new Decimal(0),
        rate: new Decimal(1000),

        energydrink: new Decimal(0),
        enabledrobots: true,

        currentTrading: [],
        maxCompanies: 1,
        companies: [],

        Cconverter: "C",
        CconvertPercent: new Decimal(0.5),

        unlockedEF: false,
        fakefactories: new Decimal(0),
        fakefactoriesconversion: new Decimal(0.1),

        factorytool: "conveyor",
        popularitygain: new Decimal(1),
        conveyors: 2,
        totalconveyors: 2,

        popularity: new Decimal(0),
        movetime: 2500,//ms
        factoryisrunning: false,
        autolaunch: false,
        timeuntillaunch: 1000,
        unlockedautolaunch: false,

        factorybuildersaves: {
            1: {},
            2: {},
            3: {},
        }

    }},
    autoUpgrade() {
        return hasUpgrade("&", 16) && player.F.total.gte(1) && player.F.resetTime > 0.1
    },
    color: "rgb(0, 0, 255)",
    milestonePopups: true,
    update(diff) {
        let p = player.F.product.add(player.F.generation.times(player.gameSpeed).times(new Decimal(1).div(player.F.rate).times(50)))
        //rate: player.F.generation.times(new Decimal(1).div(player.F.rate).times(50))
        if (player.paused || (!player.F.enabledrobots && hasUpgrade("F", 31)) && (p.gte(1.79e308) && !player.breakinf)) {
            if (p.gte(1.79e308)) {
                player.F.product = new Decimal(1.79e308)
            }
        }
        else {
            if (hasUpgrade("F", 31)) {
                if ((player.E.points.gt(1) || hasUpgrade("F", 53))) {
                    if (!hasUpgrade("F", 53)) {
                        player.F.product = p

                        let e = (player.E.points.pow(0.1).div(100).add(1))

                        if (layerF.isTrading("FactoryProducers")) e = e.pow(3)
                        if (hasUpgrade("F", 41)) e = e.pow(0.3)


                        if (player.E.points.div(e).sub(1).gt(0)) {
                            player.E.points = player.E.points.div(e).sub(1)
                        }
                        else {
                            player.F.product = p
                        }
                    }
                    else {
                        player.F.product = p
                    }
                }
                else {
                }
            }
            else {
                player.F.product = p
            }
        }

        if (hasUpgrade("&", 82)) {
            player.F.energydrink = player.F.energydrink.add(upgradeEffect("&", 82).times(diff).floor())
        }

        for (i in player.F.currentTrading) {
            let pay
            if (typeof layerF.trading[player.F.currentTrading[i]].pay == "function") {
                pay = layerF.trading[player.F.currentTrading[i]].pay()
            }
            else {
                pay = layerF.trading[player.F.currentTrading[i]].pay 
            }  
            if (player.F.product.sub(pay).lt(0)) {
                player.F.currentTrading.splice(i,1)
            }
            else {
                player.F.product = player.F.product.sub(pay.div(20))
            }
        }

        if (hasUpgrade("F", 66)) {
            player.F.fakefactories = player.F.points.add(getBuyableAmount("F",11).times(player.F.fakefactoriesconversion))
        }
        else {
            player.F.fakefactories = player.F.points
        }

        if (player.F.timeuntillaunch - diff <= 0) {
            player.F.timeuntillaunch = 0
        }
        else {
            player.F.timeuntillaunch -= diff
        }
        if (player.F.unlockedautolaunch && player.F.autolaunch) {
            layerF.runfactory()
        }

    },
    energydrink() {
        if (player.F.energydrink.gt(0) && ((player.F.enabledrobots && hasUpgrade("F", 31))||!hasUpgrade("F",31)) && (player.E.points.gte(0) && !hasUpgrade("F", 31) || hasUpgrade("F",53))) {
            if (new Decimal(Math.random()).times(100000).times(player.F.upgrades.length) > new Decimal(99999).div(player.F.energydrink.add(1).log(100).add(1)).div(new Decimal(1+hasUpgrade("F",16)).min(1.25))) {
                player.F.energydrink = player.F.energydrink.sub(1)
            }
        }
    },
    rate() {
        let rate = new Decimal(1000)

        if (hasUpgrade("F", 22)) rate = rate.div(2)
        if (hasUpgrade("F", 31)) rate = rate.div(4)
        if (hasUpgrade("F", 32)) rate = rate.div(player.F.energydrink.add(1).log(1.01).add(1))
        else {rate = rate.div(player.F.energydrink.add(1).log(10).add(1))}
        if (layerF.isTrading("FactoryProducers")) {rate = rate.div(125)}
        if (hasUpgrade("F", 41)) {rate = rate.div(1.2)}
        if (hasUpgrade("F", 62)) {rate = rate.div(new Decimal(challengeCompletions("E", 11)).add(1))}
        if (hasUpgrade("F", 65)) {rate = rate.div(5)}

        player.F.rate = rate
    },
    trading() {
        let c = 1
        
        if (hasUpgrade("F", 63)) {c = c + 1}

        player.F.maxCompanies = c
    },
    reachedinf() {
        if (player[this.layer].product.gte(1.79e308)) {
            player[this.layer].product = new Decimal(1.79e308)
            player[this.layer].reachInf = true
        }
        else {
            player[this.layer].reachInf = false
        }
    },
    productgeneration() {
        let gen = new Decimal(0)

        if (hasUpgrade("F", 11)) {gen = gen.add(1)}
        if (hasUpgrade("F", 12)) {gen = gen.add(2)}
        if (hasUpgrade("F", 13)) {gen = gen.add(3)}
        if (hasUpgrade("F", 14)) {gen = gen.add(5)}
        if (hasUpgrade("F", 16)) {gen = gen.times(1.7).floor()}
        if (hasUpgrade("F", 21)) {gen = gen.add(24)}
        if (hasUpgrade("F", 22)) {gen = gen.add(48)}
        if (hasUpgrade("F", 31) && !player.E.points.eq(0)) {gen = gen.times(player.E.points.log(10).add(1))}
        if (hasUpgrade("F", 33)) {gen = gen.times(7)}
        if (hasUpgrade("F", 35)) {gen = gen.times(upgradeEffect("F", 35))}
        if (layerF.isTrading("Factorial")) {gen = gen.times(layerF.effect("Factorial"))}
        if (layerF.isTrading("FactoryProducers")) {gen = gen.times(10)}
        if (hasUpgrade("F", 42)) {gen = gen.times(player.F.energydrink.pow(0.1).add(1))}
        if (hasUpgrade("F", 43)) {gen = gen.times(upgradeEffect("F", 43))}
        if (hasUpgrade("F", 44)) {gen = gen.times(upgradeEffect("F", 44))}
        if (hasUpgrade("F", 45)) {gen = gen.times(upgradeEffect("F", 45))}
        if (hasUpgrade("F", 51)) {gen = gen.pow(1.2)}
        if (hasUpgrade("F", 52)) {gen = gen.times(10)}
        if (hasUpgrade("F", 62)) {gen = gen.times(upgradeEffect("F", 62))}
        if (hasUpgrade("F", 65)) {gen = gen.times(5)}
        gen = gen.times(player.G.generators.f.effect(player.G.generators.f.level).max(1))
        gen = gen.times(player.F.points.add(1))
        gen = gen.times(player.F.fakefactories.max(1))
        gen = gen.pow(buyableEffect("H", 12))
        if (hasMilestone("H", 2)) {gen = gen.times(100)}
        if (hasUpgrade("I", 11)) {gen = gen.times(10)}
        if (hasUpgrade("I", 13)) {gen = gen.times(upgradeEffect("I", 13))}
        if (hasUpgrade("I", 14)) {gen = gen.times(25)}
        if (hasUpgrade("I", 23)) {gen = gen.times(1e15)}
        if (hasUpgrade("I", 122)) {gen = gen.times(upgradeEffect("I", 122))}
        if (player.I.feature.a) gen = gen.times(tmp.A.atomeff)
        if (inChallenge("G", 23)) mult = player.G.generators.f.effect(player.G.generators.f.level)
        player.F.generation = gen
    },
    gainMult() { // Calculate the exponent on main currency from bonuses
        return new Decimal(1)
    },
    getResetGain() {
        let req = new Decimal(1)
        
        return req
    },
    getNextAt() {
        let req = new Decimal(10).pow(player.F.total.times(9))

        if (player.F.total.eq(0)) {
            req = new Decimal(0)
        }



        if (hasUpgrade("F", 54)) {
            req = req.div(upgradeEffect("F", 54))
        }
        return req
    },
    canReset() {
        try {
            return player.E.points.gte(tmp.F.nextAt) && (hasUpgrade("E", 36) || player.F.total.gte(1)) && !inChallenge("G", 21)
        }
        catch {
            return false
        }
    },
    autoPrestige() {
        return hasUpgrade("&", 84)
    },
    skiplower() {
        return hasUpgrade("&", 84)
    },
    onPrestige() {
        if (hasUpgrade("&", 91)) return
        else {
            let upg = player.F.upgrades
            player.F.energydrink = new Decimal(0)
            player.F.product = new Decimal(0)
            player.F.enabledrobots = true

            let factoryupg = []
            if (hasUpgrade("F", 51)) {
                factoryupg.push('51')
            }
            if (hasUpgrade("F", 52)) {
                factoryupg.push('52')
            }
            if (hasUpgrade("F", 53)) {
                factoryupg.push('53');
            }
            if (hasUpgrade("F", 54)) {
                factoryupg.push('54')
            }

            player.F.upgrades = factoryupg
        }


        
        
    },
    resource: "F", // Name of prestige currency
    baseResource: "E", // Name of resource prestige is based on
    baseAmount() {return player.E.points}, // Get the current amount of baseResource
    type: "static", // normal: cost to gain currency depends on amount gained. static: cost depends on how much you already have
    branches: ["E"],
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

        let keep = ["productname", "factorybuildersaves"]
        let upg = player.F.upgrades
        let upgs = []

        if (hasUpgrade("F", 51) && layers[reset].row != this.row) {upgs.push(51)}
        if (hasUpgrade("F", 52) && layers[reset].row != this.row) {upgs.push(52)}
        if (hasUpgrade("F", 53) && layers[reset].row != this.row) {upgs.push(53)}
        if (hasUpgrade("F", 54) && layers[reset].row != this.row) {upgs.push(54)}

        if (layers[reset].row != this.row) {upgs = []}

        layerDataReset(this.layer, keep)

        player.F.upgrades = upgs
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
    callablefunction() {
        player.F.productname = document.getElementById("F-prodname1").value
    },
    row: 5, // Row the layer is in on the tree (0 is the first row)
    hotkeys: [
        {key: "f", description: "f: Reset for F", onPress(){if (canReset(this.layer)) doReset(this.layer)}},
    ],
    effect() {
        let effect = player.F.product.add(1).log(10).times(5).add(1)

        if (hasUpgrade("F", 23)) effect = effect.times(40)
        return effect
    },
    effectDescription() {
        let x = "and your "+format(player.F.product)+" "+player.F.productname+" boost LP by "+format(this.effect())+"x"
        if (inChallenge("G", 22)) {
            x += " & "+format(new Decimal("15").pow(player.F.product.add(1).log(2.5).add(1)))+"x"
        }
        return x
    },
    gameview() {
        return 0
    },
    layerShown(){
        if (hasUpgrade("E", 36)) {
            player[this.layer].shown = true
        }
        return player[this.layer].shown && player.gameview.includes(this.gameview())
    },
    tooltip() {
        return player.F.points+" F<br>"+format(player.F.product)+" "+player.F.productname
    },
    upgrades: {
        11: {
            title: "Factory Initalisation",
            description: "First person employed! ...its you. Start generating +1 product",
            cost: new Decimal(0),

            currencyLayer: "F",
            currencyInternalName: "product",
            currencyDisplayName() {return player.F.productname},
            unlocked() {return player.F.points.gte(1) || hasUpgrade("F", 11) || player.F.upgrades.length > 0},
        },
        12: {
            title: "Advertisement",
            description: "Advertise your factory so you can get more workers. Its not very effective. Generate +2 product",
            cost: new Decimal(10),

            currencyLayer: "F",
            currencyInternalName: "product",
            currencyDisplayName() {return player.F.productname},
            unlocked() {return hasUpgrade("F",11)},
        },
        13: {
            title: "Friends and family",
            description: "Invite friends and family to help you, but they want a price... Generate +3 product",
            cost: new Decimal(25),

            currencyLayer: "F",
            currencyInternalName: "product",
            currencyDisplayName() {return player.F.productname},
            unlocked() {return hasUpgrade("F",12)},
        },
        14: {
            title: "Social Media",
            description: "Advertise your factory on social media so more people can contribute. Generate +5 product",
            cost: new Decimal(75),

            currencyLayer: "F",
            currencyInternalName: "product",
            currencyDisplayName() {return player.F.productname},
            unlocked() {return hasUpgrade("F",13)},
        },
        15: {
            title: "Free energy drinks",
            description: "Finally starting to see some progress! Also you have alot more money than you need so why not buy an energy drink vending machine? Unlock a clickable.",
            cost: new Decimal(150),

            currencyLayer: "F",
            currencyInternalName: "product",
            currencyDisplayName() {return player.F.productname},
            unlocked() {return hasUpgrade("F",14)},
        },
        16: {
            title: "Invite a friend promo",
            description: "You decide that you need more people and should probably start working a bit outside the box. Whoever invites a friend to work gets 10 free energy drinks. Generate x1.7 product but ED (Energy Drinks) are twice the demand",
            cost: new Decimal(500),

            currencyLayer: "F",
            currencyInternalName: "product",
            currencyDisplayName() {return player.F.productname},
            unlocked() {return hasUpgrade("F",15)},
        },
        21: {
            title: "Redesign your company",
            description: "Your company logo looks bad, your factory looks bad. Redesign it all and make it look better for more people to work. Generate +24 product",
            cost: new Decimal(1000),

            currencyLayer: "F",
            currencyInternalName: "product",
            currencyDisplayName() {return player.F.productname},
            unlocked() {return hasUpgrade("F",16)},
        },
        22: {
            title: "Limited Edition",
            description: 'Limited Edition "Energy" Drink. Who even knows what they put into this anymore. Generate +48 product and workers work twice as fast',
            cost: new Decimal(2500),

            currencyLayer: "F",
            currencyInternalName: "product",
            currencyDisplayName() {return player.F.productname},
            unlocked() {return hasUpgrade("F",21)},
        },
        23: {
            title: "Forty Fold",
            description: "Multiply the layer effect by 40x",
            cost: new Decimal(10000),

            currencyLayer: "F",
            currencyInternalName: "product",
            currencyDisplayName() {return player.F.productname},
            unlocked() {return hasUpgrade("F",22)},
        },
        24: {
            title: "Factory Automation",
            description: "Generate A based on your Product (capped at 1000%)",
            cost: new Decimal(10000),
            effect() {
                return player.F.product.add(1).log(2).add(1).min(10)
            },
            effectDisplay() {
                if (this.effect().gte(10)) {
                    return "+"+format(upgradeEffect(this.layer, this.id).times(100))+"% (CAPPED)"
                }
                else {
                    return "+"+format(upgradeEffect(this.layer, this.id).times(100))+"%"
                }
            },

            currencyLayer: "F",
            currencyInternalName: "product",
            currencyDisplayName() {return player.F.productname},
            unlocked() {return hasUpgrade("F",23)},
        },
        25: {
            title: "Factory Butomation",
            description: "Generate B based on your Product (capped at 500%) and raise the B generation cap to Product... (omega woah)",
            cost: new Decimal(15000),
            effect() {
                return player.F.product.add(1).log(3).add(1).min(5)
            },
            effectDisplay() {
                if (this.effect().gte(5)) {
                    return "+"+format(upgradeEffect(this.layer, this.id).times(100))+"% (CAPPED)"
                }
                else {
                    return "+"+format(upgradeEffect(this.layer, this.id).times(100))+"%"
                }
            },

            currencyLayer: "F",
            currencyInternalName: "product",
            currencyDisplayName() {return player.F.productname},
            unlocked() {return hasUpgrade("F",24)},
        },
        26: {
            title: "Cool Factory",
            description: "Generate C based on your Product (capped at 250%)",
            cost: new Decimal(25000),
            effect() {
                return player.F.product.add(1).log(5).add(1).min(2.5)
            },
            effectDisplay() {
                if (this.effect().gte(2.5)) {
                    return "+"+format(upgradeEffect(this.layer, this.id).times(100))+"% (CAPPED)"
                }
                else {
                    return "+"+format(upgradeEffect(this.layer, this.id).times(100))+"%"
                }
            },


            currencyLayer: "F",
            currencyInternalName: "product",
            currencyDisplayName() {return player.F.productname},
            unlocked() {return hasUpgrade("F",25)},
        },
        31: {
            title: "AI",
            description: "Lets just replace everyone with robots. Robots work 4x faster and more based on energy but they also take energy. Oh and energy drinks are replaced with superchargers branded as energy drinks.",
            cost: new Decimal(50000),


            currencyLayer: "F",
            currencyInternalName: "product",
            currencyDisplayName() {return player.F.productname},
            unlocked() {return hasUpgrade("F",26)},
        },
        32: {
            title: "Premium Energy Superchargers",
            description: "The energy drink price is tripled but is way more efficient",
            cost: new Decimal(125000),


            currencyLayer: "F",
            currencyInternalName: "product",
            currencyDisplayName() {return player.F.productname},
            unlocked() {return hasUpgrade("F",31)},
        },
        33: {
            title: "Worldwide shipping",
            description: "Use your money to become world wide. 7x more product.",
            cost: new Decimal(1e8),


            currencyLayer: "F",
            currencyInternalName: "product",
            currencyDisplayName() {return player.F.productname},
            unlocked() {return hasUpgrade("F",32)},
        },
        34: {
            title: "Where do we even store these things???",
            description: "We keep expanding the factory to add more robots and boost production. Its time we become fully worldwide. Boost energy by 100x when under the next factory requirement.",
            cost: new Decimal(2.5e9),


            currencyLayer: "F",
            currencyInternalName: "product",
            currencyDisplayName() {return player.F.productname},
            unlocked() {return hasUpgrade("F",33)},
        },
        35: {
            title: "Factory Expansion",
            description: "Products boost A-D gain along with its own gain",
            cost: new Decimal(5e9),

            effect() {
                return player.F.product.add(1).log(2).add(1).min(100)
            },
            effectDisplay() {
                if (this.effect().gte(100)) {
                    return format(upgradeEffect(this.layer, this.id))+"x (CAPPED)"
                }
                else {
                    return format(upgradeEffect(this.layer, this.id))+"x"
                }
            },


            currencyLayer: "F",
            currencyInternalName: "product",
            currencyDisplayName() {return player.F.productname},
            unlocked() {return hasUpgrade("F",34) && player.F.total.gte(2)},
        },
        36: {
            title: "Trading",
            description: "Unlock Trading",
            cost: new Decimal(5.1234567e10),


            currencyLayer: "F",
            currencyInternalName: "product",
            currencyDisplayName() {return player.F.productname},
            unlocked() {return hasUpgrade("F",35) && player.F.total.gte(2)},
        },
        41: {
            title: "Energy efficient robots",
            description: "Robots are 1.2x faster and use much less energy",
            cost: new Decimal(2e14),


            currencyLayer: "F",
            currencyInternalName: "product",
            currencyDisplayName() {return player.F.productname},
            unlocked() {return hasUpgrade("F",36) && player.F.total.gte(2)},
        },
        42: {
            title: "Ultra Energy Drinks",
            description: 'Energy Drinks boost production as well',
            cost: new Decimal(3e14),


            currencyLayer: "F",
            currencyInternalName: "product",
            currencyDisplayName() {return player.F.productname},
            unlocked() {return hasUpgrade("F",41) && player.F.total.gte(2)},
        },
        43: {
            title: "Self Productionery",
            description: 'Products boost its own gain',
            cost: new Decimal(1e15),
            effect() {
                return player.F.product.add(1).log(10).add(1).min(100)
            },
            effectDisplay() {
                if (this.effect().gte(100)) {
                    return format(upgradeEffect(this.layer, this.id))+"x (CAPPED)"
                }
                else {
                    return format(upgradeEffect(this.layer, this.id))+"x"
                }
            },


            currencyLayer: "F",
            currencyInternalName: "product",
            currencyDisplayName() {return player.F.productname},
            unlocked() {return hasUpgrade("F",42) && player.F.total.gte(2)},
        },
        44: {
            title: "Self Ditto",
            description: 'Products boost its own gain more',
            cost: new Decimal(1e16),
            effect() {
                return player.F.product.add(1).log(5).add(1).min(100)
            },
            effectDisplay() {
                if (this.effect().gte(100)) {
                    return format(upgradeEffect(this.layer, this.id))+"x (CAPPED)"
                }
                else {
                    return format(upgradeEffect(this.layer, this.id))+"x"
                }
            },


            currencyLayer: "F",
            currencyInternalName: "product",
            currencyDisplayName() {return player.F.productname},
            unlocked() {return hasUpgrade("F",43) && player.F.total.gte(2)},
        },
        45: {
            title: "Who says we cant just do this all row",
            description: 'Products boost its own gain even more',
            cost: new Decimal(5e17),
            effect() {
                return player.F.product.add(1).log(2).add(1).min(1000)
            },
            effectDisplay() {
                if (this.effect().gte(1000)) {
                    return format(upgradeEffect(this.layer, this.id))+"x (CAPPED)"
                }
                else {
                    return format(upgradeEffect(this.layer, this.id))+"x"
                }
            },


            currencyLayer: "F",
            currencyInternalName: "product",
            currencyDisplayName() {return player.F.productname},
            unlocked() {return hasUpgrade("F",44) && player.F.total.gte(2)},
        },
        46: {
            title: "Me",
            description: 'Products boost energy gain',
            cost: new Decimal(2.5e19),
            effect() {
                return player.F.product.add(1).log(100).add(1).min(1e10)
            },
            effectDisplay() {
                if (this.effect().gte(1e10)) {
                    return format(upgradeEffect(this.layer, this.id))+"x (CAPPED)"
                }
                else {
                    return format(upgradeEffect(this.layer, this.id))+"x"
                }
            },


            currencyLayer: "F",
            currencyInternalName: "product",
            currencyDisplayName() {return player.F.productname},
            unlocked() {return hasUpgrade("F",45) && player.F.total.gte(2)},
        },
        51: {
            title: "Worldwide",
            description: "^1.2 Product gain",
            cost: new Decimal(1),
            unlocked() {return hasAchievement("Ach", 66)},
            canAfford() {
                if (player.F.points.gte(this.cost)) {
                    return true
                }else {
                    return false
                }
            },
            pay() {
                if (!hasAchievement("Ach", 82)) {
                    player.F.points = player.F.points.sub(this.cost)
                }
                
            }

        },
        52: {
            title: "Fold Ten",
            description: "10x A-E and product gain",
            cost: new Decimal(2),
            unlocked() {return hasAchievement("Ach", 66)},
            canAfford() {
                if (player.F.points.gte(this.cost)) {
                    return true
                }
                else {
                    return false
                }
            },
            pay() {
                if (!hasAchievement("Ach", 82)) {
                    player.F.points = player.F.points.sub(this.cost)
                }
            }
        },
        53: {
            title: "Perpetual robots",
            description: 'Robots make their own energy and no longer take energy',
            cost: new Decimal(1),
            unlocked() {return hasAchievement("Ach", 66)},
            canAfford() {
                if (player.F.points.gte(this.cost)) {
                    return true
                }
                else {
                    return false
                }
            },
            pay() {
                if (!hasAchievement("Ach", 82)) {
                    player.F.points = player.F.points.sub(this.cost)
                }
                else {
                    return false
                }
            }
        },
        54: {
            title: "Factory after Factory after",
            description: 'Each energy factory makes normal factories 25x cheaper compounding, capped at 1e1000',
            cost: new Decimal(1),
            effect() {
                return getBuyableAmount("F", 11).pow(25).min("1e1000").add(1)
            },
            effectDisplay() {
                if (this.effect().gte("1e1000")) {
                    return format(upgradeEffect(this.layer, this.id))+"x (CAPPED)"
                }
                else {
                    return format(upgradeEffect(this.layer, this.id))+"x"
                }
            },
            unlocked() {return hasUpgrade("F", 51) && hasUpgrade("F", 52) && hasUpgrade("F", 53) && hasUpgrade("F", 66) || hasUpgrade("F", 54) || hasUpgrade("&", 82)},
            canAfford() {
                if (player.F.points.gte(this.cost)) {
                    return true
                }
                else {
                    return false
                }
            },
            pay() {
                if (!hasAchievement("Ach", 82)) {
                    player.F.points = player.F.points.sub(this.cost)
                }
            }
        },



        61: {
            title: "Energy Factories",
            description: 'With enough product, you can buy an energy facility which increases energy gain even more.',
            cost: new Decimal(0),
            onPurchase() {
                player.F.unlockedEF = true
            },


            currencyLayer: "F",
            currencyInternalName: "product",
            currencyDisplayName() {return player.F.productname},
            unlocked() {return hasUpgrade("F",46) && player.F.total.gte(2)},
        },
        62: {
            title: "Supercharger",
            description: 'Energy boosts product gain even more along with energy charge dividing rate',
            cost: new Decimal(7e21),
            effect() {
                return player.E.points.pow(0.1).add(1)
            },
            effectDisplay() {
                if (this.effect().gte(1e10)) {
                    return format(upgradeEffect(this.layer, this.id))+"x (CAPPED)"
                }
                else {
                    return format(upgradeEffect(this.layer, this.id))+"x"
                }
            },


            currencyLayer: "F",
            currencyInternalName: "product",
            currencyDisplayName() {return player.F.productname},
            unlocked() {return hasUpgrade("F",61)},
        },
        63: {
            title: "Good reputation",
            description: 'Your reputation with other companies allows you to trade with 2 companies simultaneously',
            cost: new Decimal(1e25),


            currencyLayer: "F",
            currencyInternalName: "product",
            currencyDisplayName() {return player.F.productname},
            unlocked() {return hasUpgrade("F",62) && player.F.total.gte(2)},
        },
        64: {
            title: "Better Energy Factories",
            description: 'Energy Factories are 10x better and cost base is 10x less',
            cost: new Decimal(2e26),


            currencyLayer: "F",
            currencyInternalName: "product",
            currencyDisplayName() {return player.F.productname},
            unlocked() {return hasUpgrade("F",63) && player.F.total.gte(2)},
        },
        65: {
            title: "Five",
            description: '5x product and prodction rate because our empire is so cool',
            cost: new Decimal(3e28),


            currencyLayer: "F",
            currencyInternalName: "product",
            currencyDisplayName() {return player.F.productname},
            unlocked() {return hasUpgrade("F",64) && player.F.total.gte(2)},
        },
        66: {
            title: "Fake Factories",
            description: 'Energy factories act as a tenth of a normal factory. This doesnt take place where factories are a currency/requirement or upgrades that take factories. You can also buy 5 more energy factories.',
            cost: new Decimal(2.5e29),


            currencyLayer: "F",
            currencyInternalName: "product",
            currencyDisplayName() {return player.F.productname},
            unlocked() {return hasUpgrade("F",65) && player.F.total.gte(2)},
        }
    },
    milestones: {
        1: {
            requirementDescription: "2e6 Popularity",
            effectDescription: "Auto launch",
            unlocked() {return true},
            done() {return player.F.popularity.gte(2e6)},
        },
    },
    buyables: {
        11: {
            title: "Factory of Energy",
            description() {
                if (hasUpgrade("F", 64)) {
                    return "Using product, you can buy energy factories. These boost energy reset along with increasing the generation cap by +1250% for each factory. These are kept on factory reset"
                }
                else {
                    return "Using product, you can buy energy factories. These boost energy reset along with increasing the generation cap by +125% for each factory. These are kept on factory reset"
                }
            },
            purchaseLimit() {
                let limit = new Decimal(30)

                if (hasUpgrade("F",66)) {limit = limit.add(5)}
                limit = limit.times(new Decimal(player["%"] ? new Decimal(player["%"].effect.f).add(1) : 1))

                return limit.floor()
            },
            unlocked() {return hasUpgrade("F", 61) || player.F.unlockedEF},
            cost(x) {
                if (hasUpgrade("F", 64)) {
                    return new Decimal(1e1).pow(x)
                }
                else {
                    return new Decimal(1e2).pow(x)
                }
            },
            display() {
                if (this.purchaseLimit()) {
                    return ""+this.description()+"<br>Cost: " + format(this.cost()) + " "+player.F.productname + "<br>Bought: " + getBuyableAmount(this.layer, this.id) + "/"+format(this.purchaseLimit())
                }
                else {
                    return ""+this.description()+"<br>Cost: " + format(this.cost()) + " "+player.F.productname + "<br>Bought: " + getBuyableAmount(this.layer, this.id)
                }
            },
            canAfford() {
                return player[this.layer].product.gte(this.cost())
            },
            buy() {
                if (player[this.layer].points.sign == -1) return
                player[this.layer].product = player[this.layer].product.sub(this.cost())
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
            },
            effect(x) {
                let eff = new Decimal(10).pow(x).add(1)

                return eff
            },
        },
        21: {
            title: "Factory Workers",
            description: "30% less movement time",
            purchaseLimit() {
                let limit = new Decimal(15)

                return limit.floor()
            },
            unlocked() {return player.I.feature.f},
            cost(x) {
                let c = new Decimal(10).pow(x.add(1).div(10))

                return c
            },
            display() {
                if (this.purchaseLimit()) {
                    return ""+this.description+"<br>Cost: " + format(this.cost()) + " Popularity" + "<br>Bought: " + formatWhole(getBuyableAmount(this.layer, this.id)) + "/"+format(this.purchaseLimit())+"<br>Effect: "+format(buyableEffect(this.layer, this.id))+"%" 
                }
                else {
                    return ""+this.description+"<br>Cost: " + format(this.cost()) + " Popularity" + "<br>Bought: " + formatWhole(getBuyableAmount(this.layer, this.id)) + "<br>Effect: "+format(buyableEffect(this.layer, this.id))+"%"
                }
            },
            canAfford() {
                return player[this.layer].popularity.gte(this.cost())
            },
            buy() {
                if (player[this.layer].points.sign == -1) return
                player[this.layer].popularity = player[this.layer].popularity.sub(this.cost())
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
            },
            effect(x) {
                let eff = 1.30 ** x
                return eff
            },
        },
        22: {
            title: "Factory Conveyor",
            description: "+1 Conveyor",
            purchaseLimit() {
                let limit = new Decimal(77)

                return limit.floor()
            },
            unlocked() {return player.I.feature.f},
            cost(x) {
                let c = new Decimal(1.1).pow(x.div(2).pow(2))

                return c
            },
            display() {
                if (this.purchaseLimit()) {
                    return ""+this.description+"<br>Cost: " + format(this.cost()) + " Popularity" + "<br>Bought: " + formatWhole(getBuyableAmount(this.layer, this.id)) + "/"+format(this.purchaseLimit())+"<br>Effect: "+format(buyableEffect(this.layer, this.id))+"%" 
                }
                else {
                    return ""+this.description+"<br>Cost: " + format(this.cost()) + " Popularity" + "<br>Bought: " + formatWhole(getBuyableAmount(this.layer, this.id)) + "<br>Effect: "+format(buyableEffect(this.layer, this.id))+"%"
                }
            },
            canAfford() {
                return player[this.layer].popularity.gte(this.cost())
            },
            buy() {
                if (player[this.layer].points.sign == -1) return
                player[this.layer].popularity = player[this.layer].popularity.sub(this.cost())
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))

                player.F.conveyors++
                player.F.totalconveyors++
            },
        },
        23: {
            title: "Factory Production Line",
            description: "+0.01x popularity gain per conveyor",
            purchaseLimit() {
                let limit = new Decimal(99)

                return limit.floor()
            },
            unlocked() {return player.I.feature.f},
            cost(x) {
                let c = new Decimal(5).times(new Decimal(1.2).pow(x.add(1)))

                if (c.gte(10000)) {
                    c = c.times(new Decimal(c).div(10000).pow(2.5))
                }

                return c
            },
            display() {
                if (this.purchaseLimit()) {
                    return ""+this.description+"<br>Cost: " + format(this.cost()) + " Popularity" + "<br>Bought: " + formatWhole(getBuyableAmount(this.layer, this.id)) + "/"+format(this.purchaseLimit())+"<br>Effect: +"+format(buyableEffect(this.layer, this.id))+"x" 
                }
                else {
                    return ""+this.description+"<br>Cost: " + format(this.cost()) + " Popularity" + "<br>Bought: " + formatWhole(getBuyableAmount(this.layer, this.id)) + "<br>Effect: +"+format(buyableEffect(this.layer, this.id))+"x"
                }
            },
            canAfford() {
                return player[this.layer].popularity.gte(this.cost())
            },
            effect(x) {
                let eff = x.div(100)



                return eff

            },
            buy() {
                if (player[this.layer].points.sign == -1) return
                player[this.layer].popularity = player[this.layer].popularity.sub(this.cost())
                setBuyableAmount(this.layer, this.id, getBuyableAmount(this.layer, this.id).add(1))
            },
        },
    },
    movetime() {
        let x = 2500

        x = x / buyableEffect("F", 21)

        player.F.movetime = x
    },
    clickables: {
        11: {
            title: "Buy energy drinks",
            cost() {
                let c = new Decimal(50)

                if (hasUpgrade("F", 32)) c = c.times(3)
                return c
            },
            canClick() {return player.F.product.gte(this.cost())},
            onClick() {
                if (player.F.product.gte(this.cost())) {
                    player.F.product = player.F.product.sub(this.cost())
                    player.F.energydrink = player.F.energydrink.add(10)
                }
                else {
                }
            },
            display() {
                if (false) {
                    return "Costs "+this.cost()+" Product (hold to buy max)<br><b>You have "+player.F.energydrink+" Energy Drinks"
                }
                else {
                    return "Costs "+this.cost()+" Product<br><b>You have "+format(player.F.energydrink)+" Energy Drinks"
                }
            },
            onHold() {
                if (false) {
                    if (player.F.product.gte(this.cost())) {
                        player.F.energydrink = player.F.energydrink.add(player.F.product.div(this.cost()).floor())
                        player.F.product = player.F.product.sub(this.cost().times(player.F.product.div(this.cost()).floor()))
                    }

                }
            },
            unlocked() {
                return hasUpgrade("F", 15)
            }
            
        },
        12: {
            title: "Respec Product for Energy",
            cost() {
                let c = new Decimal(50)

                if (hasUpgrade("F", 32)) c = c.times(3)
                return c
            },
            canClick() {return player.F.product.gte(this.cost()) && !player.E.points.eq(0)},
            onClick() {
                player.E.points = player.E.points.add(player.F.product.div(5).min(1.79e308))
                player.F.product = new Decimal(0)
                player.F.enabledrobots = false
            },
            display() {
                if (player.E.points.eq(0)) {
                    return "<h3>You cannot have 0 E to do this</h3>"
                }
                else {
                    return "Through some sort of dark magic you can sell all your product for "+format(player.F.product.div(5).min(1.79e308))+" Energy and disable robots"
                }
            },
            unlocked() {
                return hasUpgrade("F", 31)
            }
            
        },
        13: {
            title: "Robot Status",
            canClick() {return true},
            onClick() {
                player.F.enabledrobots = !player.F.enabledrobots
            },
            display() {
                if (player.F.enabledrobots) {
                    return "Generate"
                }
                else {
                    return "Idle"
                }
            },
            unlocked() {
                return hasUpgrade("F", 31)
            }
            
        },
        31: {
            title() {return "Reroll"},
            canClick() {return true},
            onClick() {
                player.F.currentTrading = []
                layerF.reroll()
            },
            display() {
                return "Reroll current traders which clears trades"
            },
            unlocked() {
                return hasUpgrade("F", 36) || hasUpgrade("&", 84)
            },
        },
        21: {
            title() {return "Company: "+player.F.companies[0]},
            canClick() {return player.F.currentTrading.length < player.F.maxCompanies || player.F.currentTrading.includes(player.F.companies[0])},
            onClick() {
                if (player.F.currentTrading.includes(player.F.companies[0])) {
                    player.F.currentTrading.splice(player.F.currentTrading.indexOf(player.F.companies[0]),1)
                }
                else {
                    player.F.currentTrading.push(player.F.companies[0])
                }
            },
            display() {
                return layerF.trading[player.F.companies[0]].description()
            },
            unlocked() {
                return hasUpgrade("F", 36) || hasUpgrade("&", 84)
            },
            style() {
                if (player.F.currentTrading.includes(player.F.companies[0])) {
                    return {
                        "backgroundColor": "lime", 
                    }
                }
                else {
                    return {
                        
                    }
                }
            },
            
        },
        22: {
            title() {return "Company: "+player.F.companies[1]},
            canClick() {return player.F.currentTrading.length < player.F.maxCompanies || player.F.currentTrading.includes(player.F.companies[1])},
            onClick() {
                if (player.F.currentTrading.includes(player.F.companies[1])) {
                    player.F.currentTrading.splice(player.F.currentTrading.indexOf(player.F.companies[1]),1)
                }
                else {
                    player.F.currentTrading.push(player.F.companies[1])
                }
            },
            display() {
                return layerF.trading[player.F.companies[1]].description()
            },
            unlocked() {
                return hasUpgrade("F", 36) || hasUpgrade("&", 84)
            },
            style() {
                if (player.F.currentTrading.includes(player.F.companies[1])) {
                    return {
                        "backgroundColor": "lime", 
                    }
                }
                else {
                    return {
                        
                    }
                }
            },
            
        },
        23: {
            title() {return "Company: "+player.F.companies[2]},
            canClick() {return player.F.currentTrading.length < player.F.maxCompanies || player.F.currentTrading.includes(player.F.companies[2])},
            onClick() {
                if (player.F.currentTrading.includes(player.F.companies[2])) {
                    player.F.currentTrading.splice(player.F.currentTrading.indexOf(player.F.companies[2]),1)
                }
                else {
                    player.F.currentTrading.push(player.F.companies[2])
                }
            },
            display() {
                return layerF.trading[player.F.companies[2]].description()
            },
            unlocked() {
                return hasUpgrade("F", 36) || hasUpgrade("&", 84)
            },
            style() {
                if (player.F.currentTrading.includes(player.F.companies[2])) {
                    return {
                        "backgroundColor": "lime", 
                    }
                }
                else {
                    return {
                        
                    }
                }
            },
            
        },
        41: {
            title() {return "CCCConverter"},
            canClick() {return true},
            onClick() {
                //128 C to 1 E
                let percent = document.getElementById("F-Cconverter-value").value

                if (percent.includes("%")) {
                    percent = new Decimal(parseInt(percent)).div(100)
                }
                percent = new Decimal(percent)
                if (percent.gt(1) && percent.lte(100)) {
                    percent = percent.div(100)
                }

                if (percent.gt(1) || percent.lte(0)) {
                    return
                }
                else {
                    addPoints("E", player.C.points.times(percent).div(128))
                    player.C.points = player.C.points.times(new Decimal(1).sub(percent))
                }
            },
            display() {
                return "Generate"
            },
            unlocked() {
                return hasUpgrade("F", 36)
            },
            style() {
                if (player.F.currentTrading.includes(player.F.companies[2])) {
                    return {
                        "backgroundColor": "lime", 
                    }
                }
                else {
                    return {
                        
                    }
                }
            },
        },
        51: {
            title() {return "Tool"},
            canClick() {return !player.F.factoryisrunning},
            onClick() {
                let tool = ["conveyor", "factory", "shop", "none"]
                if (tool.indexOf(player.F.factorytool)+1 % tool.length == tool.length) {
                    player.F.factorytool = tool[0]
                }
                else {
                    player.F.factorytool = tool[tool.indexOf(player.F.factorytool)+1 % tool.length]
                }
                updateClickableTemp("F")
            },
            display() {
                return player.F.factorytool
            },
            unlocked() {
                return player.I.feature.f
            },
            style() {
            },
            
        },
        52: {
            title() {return "Launch"},
            canClick() {
                let hasfactory = false
                let shophas = false
                let factoryid
                for (i in player.F.grid){
                    let g = player.F.grid[i]
                    if (g.type == "factory") {hasfactory = true; factoryid = i}
                    if (g.type == "shop") {shophas = true}
                }

                if (shophas && hasfactory && !player.F.factoryisrunning) {
                    return true
                }
                return false
            },
            onClick() {
                if (this.canClick()) {
                    layerF.runfactory()
                }
            },
            display() {
                return "(Movement time per conveyor: "+formatTime(player.F.movetime/1000)+")"
            },
            unlocked() {
                return player.I.feature.f
            },
            style() {
            },
            
        },
        53: {
            title() {return "End Launch"},
            canClick() {
                return player.F.factoryisrunning
            },
            onClick() {
                player.F.factoryisrunning = false
                player.F.popularitygain = new Decimal(1)
                let t = player.F.grid
                for (i in t) {
                    if (getGridData("F", i).type == "conveyor" || getGridData("F", i).color == "lime") {
                        setGridDataObj("F", i, "type", "conveyor")
                        setGridDataObj("F", i, "color", "red")
                    }
                }
            },
            display() {
            },
            unlocked() {
                return player.I.feature.f
            },
            style() {
            },
            
        },
        54: {
            title() {return "Clear Factory"},
            canClick() {
                return true
            },
            onClick() {
                player.F.factoryisrunning = false
                let t = player.F.grid
                for (i in t) {
                    setGridDataObj("F", i, "type", "none")
                    setGridDataObj("F", i, "color", "green")
                }
                player.F.conveyors = Number(getBuyableAmount("F", 22))+2

            },
            display() {
            },
            unlocked() {
                return player.I.feature.f
            },
            style() {
            },
            
        },
        55: {
            title() {return "Auto Launch"},
            canClick() {
                if (player.F.popularity.gte(50000)) {
                    player.F.unlockedautolaunch = true
                }
                return player.F.unlockedautolaunch
            },
            onClick() {
                player.F.autolaunch = !player.F.autolaunch

            },
            display() {
                return (player.F.autolaunch ? "Enabled" : "Disabled") + !player.F.unlockedautolaunch ? "(you need 50000 popularity)" : ""
            },
            unlocked() {
                return player.I.feature.f
            },
            style() {
            },
            
        },
        61: {
            title() {return "Save"},
            canClick() {
                return true
            },
            onClick() {
                player.F.factorybuildersaves[1] = [structuredClone(player.F.grid), player.F.conveyors]
                let g = 0
                let t = player.F.factorybuildersaves[1]
            },
            display() {
                let g = 0
                let t = player.F.factorybuildersaves[1][0]
                for (i in t) {
                    if (t[i].type == "conveyor") {
                        g++;
                    }
                }
                console.log(g)
                return "Conveyors: "+g
            },
            unlocked() {
                return player.I.feature.f
            },
            style() {
            },
            
        },
        62: {
            title() {return "Load"},
            canClick() {
                return Object.keys(player.F.factorybuildersaves[1]).length != 0
            },
            onClick() {
                player.F.grid = structuredClone(player.F.factorybuildersaves[1][0])
                let g = 0
                let t = player.F.grid
                for (i in t) {
                    if (t[i].type == "conveyor") {
                        g++;
                    }
                }

                player.F.conveyors = player.F.factorybuildersaves[1][1]

                
            },
            display() {
                if (Object.keys(player.F.factorybuildersaves[1]).length == 0) {
                    return "You have not saved anything!"
                }
            },
            unlocked() {
                return player.I.feature.f
            },
            style() {
            },
            
        },
        63: {
            title() {return "Clear"},
            canClick() {
                return true
            },
            onClick() {
                player.F.factorybuildersaves[1] = {}
                
            },
            display() {
            },
            unlocked() {
                return player.I.feature.f
            },
            style() {
            },
            
        },
    },
    grid: {
        rows: 9, // If these are dynamic make sure to have a max value as well!
        cols: 9,
        getStartData(id) {
            return {
                type: "none",
                color: "green",
            }
        },
        getUnlocked(id) { // Default
            return true
        },
        getCanClick(data, id) {
            if (player.F.factoryisrunning) return false
            let hasfactory = false
            let shophas = false
            let factoryid
            for (i in player.F.grid){
                let g = player.F.grid[i]
                if (g.type == "factory") {hasfactory = true; factoryid = i}
                if (g.type == "shop") {shophas = true}
            }


            if (player.F.factorytool == "conveyor" && player.F.conveyors > 0) {
                return true
            }
            if (player.F.factorytool == "factory" && !hasfactory) {
                return true
            }
            if (player.F.factorytool == "shop" && !shophas) {
                return true
            }
            if (player.F.factorytool == "none") {
                return true
            }
            return false
        },
        onClick(data, id) { 
            let hasfactory = false
            let shophas = false
            let factoryid
            for (i in player.F.grid){
                let g = player.F.grid[i]
                if (g.type == "factory") {hasfactory = true; factoryid = i}
                if (g.type == "shop") {shophas = true}
            }


            let t = layerF.gettilenext(id)

            if (player.F.factorytool == "conveyor" && player.F.conveyors > 0) {
                let conveyorsclose = 0
                for (k in layerF.gettilenext(id)) {
                    if (getGridData("F",layerF.gettilenext(id)[k]).type == "conveyor") {
                        conveyorsclose++
                    }
                }
                if (getGridData("F", id).type != "conveyor" && conveyorsclose <= 3) {
                    player.F.conveyors--
                    for (i in t) {
                        if (getGridData("F", t[i]).type == "factory" || getGridData("F", t[i]).type == "none") {
                            setGridDataObj("F", id, "type", "conveyor")
                            setGridDataObj("F", id, "color", "red")
                        }
                    }
                }
            }
            if (player.F.factorytool == "factory" && !hasfactory) {
                setGridDataObj("F", id, "type", "factory")
                setGridDataObj("F", id, "color", "blue")
            }
            if (player.F.factorytool == "shop" && !shophas) {
                setGridDataObj("F", id, "type", "shop")
                setGridDataObj("F", id, "color", "yellow")
            }
            if (player.F.factorytool == "none") {
                if (getGridData("F", id).type == "conveyor") {
                    player.F.conveyors++
                }
                setGridDataObj("F", id, "type", "none")
                setGridDataObj("F", id, "color", "green")
            }
        },
        getStyle(data, id) {

            let x = {
                width: 200/tmp.F.grid.rows+"px",
                height: 200/tmp.F.grid.cols+"px",
                backgroundColor: data.color,
            }

            if (!this.getCanClick(data, id) && x.backgroundColor == "green") {
                x = {
                    width: 200/tmp.F.grid.rows+"px",
                    height: 200/tmp.F.grid.cols+"px",
                }
            }

            return x
        },
        getDisplay(data, id) {
            return id
        },
    },
    popmult() {
        let x = new Decimal(1.01)

        x = x.add(buyableEffect("F", 23))
        return x
    },
    tabFormat: {
        "Factory": {
            content: [
                "blank",
                ["raw-html",function() {
                    return "<h3>Enter a product name</h3><br><br><input type='text' id='F-prodname1' value='' placeholder='Product'></input><button onclick='tmp.F.callablefunction()'>Confirm</button>"
                }],
                "blank",
                "main-display",
                ["display-text", function() { 
                    return 'You have <h2 style="color: calc(' + tmp[this.layer].color + 'rgb(50,50,50)) ; text-shadow: 0px 0px 10px ' + tmp[this.layer].color + '; display: inline;">' + formatWhole(player[this.layer].product) +'</h2><span> '+player.F.productname+'</span>';
                }],
                "blank",
                "prestige-button",
                "blank",
                ["display-text", function() {
                    return "You are generating "+format(player.F.generation)+" "+player.F.productname+" every ~"+format(player.F.rate)+"ms"
                }],
                "blank",
                ["display-text", function() {
                    return "You have "+format(player.F.energydrink)+" Energy Drinks"
                }],
                "blank",
                ["clickables",[1]],
                "blank",
                ["upgrades",[1,2,3,4,6]],
                "buyables",

            ],
    
            unlocked() {return hasAchievement("Ach", 63)}
        },
        "Trading": {
            content: [
                "blank",
                "blank",
                ["clickables", [3]],
                ["clickables",[2]],
                "blank",
                function() {
                    if (layerF.isTrading("CreationPlaza")) {
                        return ["raw-html", "<input id='F-Cconverter-value' value='' type='text' placeholder='Convert Percent'></input>"]
                    }
                },
                function() {
                    if (layerF.isTrading("CreationPlaza")) {
                        return ["clickable", [41]]
                    }
                }
                

            ],
    
            unlocked() {return hasUpgrade("F", 36) || hasUpgrade("&", 84)}
        },
        "Factory+": {
            content: [
                "blank",
                ["raw-html",function() {
                    return "<h3>Enter a product name</h3><br><br><input type='text' id='F-prodname1' value='' placeholder='Product'></input><button onclick='tmp.F.callablefunction()'>Confirm</button>"
                }],
                "blank",
                "main-display",
                ["display-text", function() { 
                    return 'You have <h2 style="color: calc(' + tmp[this.layer].color + 'rgb(50,50,50)) ; text-shadow: 0px 0px 10px ' + tmp[this.layer].color + '; display: inline;">' + formatWhole(player[this.layer].product) +'</h2><span> '+player.F.productname+'</span>';
                }],
                "blank",
                "prestige-button",
                "blank",
                ["display-text", function() {
                    return "You are generating "+format(player.F.generation)+" "+player.F.productname+" every ~"+format(player.F.rate)+"ms"
                }],
                "blank",
                ["display-text", function() {
                    return "You have "+format(player.F.energydrink)+" Energy Drinks"
                }],
                "blank",
                ["upgrades",[5]],
                ["buyables", [1]],
                

            ],
    
            unlocked() {return hasAchievement("Ach", 66)}
        },
        "Factory Builder": {
            content: [
                ["display-text", function() { 
                    return 'You have <h2 style="color: white; text-shadow: 0px 0px 10px white; display: inline;">' + format(player[this.layer].popularity, 2) + '</h2><span> Popularity</span><br>Each conveyor traveled increases popularity gain by <h2 style="color: white; text-shadow: 0px 0px 10px white; display: inline;">' + format(tmp[this.layer].popmult, 2) + 'x</h2><span>'
                }],
                ["display-text", function() { 
                    return 'You will gain <h2 style="color: white; text-shadow: 0px 0px 10px white; display: inline;">' + format(player[this.layer].popularitygain, 2) + '</h2><span> Popularity on reaching Shop</span>'
                }],
                ["display-text", function() { 
                    return 'You have <h2 style="color: white; text-shadow: 0px 0px 10px white; display: inline;">' + format(player[this.layer].conveyors, 2) + '</h2><span> Conveyors</span>'
                }],
                ["clickables",[5]],
                "blank",
                "grid",
                "blank",
                ["clickables", [6]],
                "blank",
                ["buyables", [2]],
                

            ],
    
            unlocked() {return player.I.feature.f}
        }
    },
})

let layerF = {
    reroll() {
        let mod = Object.keys(layerF.trading)
        let list = []
        player.F.companies = []
        //player.F.currentTrading = []

        mod.forEach((str, ind) => {
            list.push(str)
        })


        for (let i = 0; i <= 2;) {
            const rng = Math.floor(Math.random() * list.length)
            player.F.companies.push(list[rng])
            list.splice(rng, 1)
            i++;
        }

    },
    isTrading(x) {
        return player.F.currentTrading.includes(x)
    },
    effect(x) {
        return layerF.trading[x].effect()
    },
    trading: {

        EnergyCo: {
            pay: new Decimal(1e9),
            effect() {

            },
            description() {
                return "EnergyCo lets you use their Latest & Greatest™ Perpetual energy machine for only <b>1e9 product</b> a second"
            }
        },
        Aproductions: {
            pay: new Decimal(1e8),
            effect() {
                return player.B.points.times(player.C.points).times(player.D.points).pow(0.05).add(1)
            },
            description() {
                return "Aproductions gives you their Currency Converter which boosts A by all main Pre-E layers (except A) for only <b>1e8 product</b> a second<br>Effect: "+format(this.effect())+"x"
            }
        },
        B1GSH0TAUT0S: {
            pay: new Decimal(5.99),
            effect() {
                return new Decimal(1)
            },
            description() {
                return "HEY    EVERY    !! IT'S ME!! EV3RY  BUDDY  'S FAVORITE [[Number 1 Rated Salesman1997]] AND WHERE ON [Living EARTH]   AM I!! BUY MY SPECIL B [Robot] FOR ONLY $5.99 [[KROMER]] SO I CAN GET [[RICH RICH RICH]]!! SO I CAN SURPASS THAT LITTLE [Good for nothing] CRT AND REACH FOR THE [[HEAVENS]]!!!!!!"
            }
        },
        BarginTeam: {
            pay: new Decimal(1e11),
            effect() {
                return player.points.add(1).log("1e1500").min(0.15)
            },
            description() {
                return "BarginTeam gives you their B supercharger which powers B by +^"+format(this.effect())+" (capped at 0.15) and increases B energizer cap by 1.2x for <b>1e11 product</b> a second"
            }
        },
        CreationPlaza: {
            pay() {
                try {
                    if (player.F.product.lte(500)) {
                        return new Decimal(50)
                    }
                    else {
                        return player.F.product.pow(0.99)
                    }
                }
                catch {return new Decimal(Infinity)}
            },
            effect() {

            },
            description() {
                return "CreationPlaza gives you their CCCConverter which converts 128 C to 1 E for <b>^0.99 of your product</b> BUT if below 500 it switches to <b>50 product</b>. Also disables E generation."
            }
        },
        DiverseCorporation: {
            pay: new Decimal(2.5e12),
            effect() {
                return player.A.points.add(1).times(player["&"].points.add(1)).times(player.B.points.add(1)).times(player.C.points.add(1)).times(player.D.points).times(player.E.points.add(1)).times(player.F.fakefactories.add(1)).times(player.F.product.add(1)).add(1).log(10).div(3).max(1)
            },
            description() {
                return "DiverseCorporation gives you their Diversity Machine which uses a diverse range of currencies to boost D by "+format(this.effect())+"x for only <b>2.5e12 product</b> a second"
            }
        },
        Factorial: {
            pay: new Decimal(1e25),
            effect() {
                if (player.F.fakefactories.gte(10)) {
                    return new Decimal(10).factorial().add(1).add(new Decimal(player.F.fakefactories).sub(9).factorial().pow(0.1))
                }
                else {
                    return player.F.fakefactories.add(1).factorial()
                }
            },
            description() {
                return "Factorial offers you to be put under their company for only <b>1e25 product</b>. Doing so lets them take advantage of your factories to boost them and you. The factorial of your factories boosts product gain (until 10). Currently: "+format(this.effect())+"x"
            }
        },
        FactoryProducers: {
            pay: new Decimal(1e10),
            effect() {

            },
            description() {
                return "FactoryProducers give you ultrafast robots that work at 125x the rate and produce 10x more but use significant amount of energy only for <b>1e10 product</b>"
            }
        }
        


        
    },
    gettilenext(id) {
        let l = String(id)
        let n = []
            //is side not 10


        if (l == "109") {
            n.push(108, 208, 209)
        }
        else if (l == "101") {
            n.push(102, 202, 201)
        }
        else if (l == "909") {
            n.push(908, 808, 809)
        }
        else if (l == "901") {
            n.push(902, 802, 801)
        }
        //left
        else if (l[2] == "1") {
            n.push(Number([Number(l[0])-1,l[1],l[2]].join("")))
            n.push(Number([Number(l[0])-1,l[1],Number(l[2])+1].join("")))
            n.push(Number([l[0],l[1],Number(l[2])+1].join("")))
            n.push(Number([Number(l[0])+1,l[1],Number(l[2])+1].join("")))
            n.push(Number([Number(l[0])+1,l[1],l[2]].join("")))
        }
        //up
        else if (l[0] == "1") {
            n.push(Number([l[0],l[1],Number(l[2])-1].join("")))
            n.push(Number([Number(l[0])+1,l[1],Number(l[2])-1].join("")))
            n.push(Number([Number(l[0])+1,l[1],l[2]].join("")))
            n.push(Number([Number(l[0])+1,l[1],Number(l[2])+1].join("")))
            n.push(Number([l[0],l[1],Number(l[2])+1].join("")))
        }
        //right
        else if (l[2] == "9") {
            n.push(Number([Number(l[0])-1,l[1],l[2]].join("")))
            n.push(Number([Number(l[0])-1,l[1],Number(l[2])-1].join("")))
            n.push(Number([l[0],l[1],Number(l[2])-1].join("")))
            n.push(Number([Number(l[0])+1,l[1],Number(l[2])-1].join("")))
            n.push(Number([Number(l[0])+1,l[1],l[2]].join("")))
        }
        //down
        else if (l[0] == "9"){
            n.push(Number([l[0],l[1],Number(l[2])-1].join("")))
            n.push(Number([Number(l[0])-1,l[1],Number(l[2])-1].join("")))
            n.push(Number([Number(l[0])-1,l[1],l[2]].join("")))
            n.push(Number([Number(l[0])-1,l[1],Number(l[2])+1].join("")))
            n.push(Number([l[0],l[1],Number(l[2])+1].join("")))
        }
        else {
            n.push(Number([l[0],l[1],Number(l[2])-1].join("")))
            n.push(Number([Number(l[0])-1,l[1],Number(l[2])-1].join("")))
            n.push(Number([Number(l[0])-1,l[1],l[2]].join("")))
            n.push(Number([Number(l[0])-1,l[1],Number(l[2])+1].join("")))
            n.push(Number([l[0],l[1],Number(l[2])+1].join("")))
            n.push(Number([Number(l[0])+1,l[1],Number(l[2])+1].join("")))
            n.push(Number([Number(l[0])+1,l[1],Number(l[2])-1].join("")))
            n.push(Number([Number(l[0])+1,l[1],l[2]].join("")))
        }
        return n

    },
    runfactory() {
        player.F.factoryisrunning = true
        let hasfactory = false
        let shophas = false
        let factoryid
        for (i in player.F.grid){
            let g = player.F.grid[i]
            if (g.type == "factory") {hasfactory = true; factoryid = i}
            if (g.type == "shop") {shophas = true}
        }

        let colored = []
        let reachedshop = false
        function gettile(id) {
            for (j in layerF.gettilenext(id)) {
                let tile = layerF.gettilenext(id)[j]
                new Promise((resolve) => {
                        setTimeout(() => {
                            resolve()
                        }, player.F.movetime)
                    }).then(() => {
                        if (!player.F.factoryisrunning) {
                            return
                        }
                        if (player.F.grid[tile].type == "conveyor" && player.F.grid[tile].color == "red" && !reachedshop) {
                                setGridDataObj("F", tile, "color", "lime")
                                colored.push(tile)
                                gettile(tile)
                                layerF.onconveyormove()
                                return

                        }
                        if (player.F.grid[tile].type == "shop") {
                            for (k in colored) {
                                setGridDataObj("F", colored[k], "color", "red")
                            }
                            reachedshop = true
                            player.F.factoryisrunning = false

                            layerF.onlaunchfinish()
                            return
                        }
                    }
                    )
            }
        }

        gettile(factoryid)




    },
    onconveyormove() {
        player.F.popularitygain = player.F.popularitygain.times(tmp.F.popmult)
    },
    onlaunchfinish() {
        player.F.popularity = player.F.popularity.add(player.F.popularitygain)
        player.F.popularitygain = new Decimal(1)
    },
    savefactory(slot) {
        let t = player.F.grid
        let s = []
        for (i in t) {
            if (getGridData("F", i).type != "none") {
                s.push([t[i], i])
            }
        }

        player.F.factorybuildersaves[slot] = s
    }   
}


