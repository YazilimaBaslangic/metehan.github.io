gdjs.metehanpenaltiprojCode = {};
gdjs.metehanpenaltiprojCode.localVariables = [];
gdjs.metehanpenaltiprojCode.idToCallbackMap = new Map();
gdjs.metehanpenaltiprojCode.GDStadiumBGObjects1= [];
gdjs.metehanpenaltiprojCode.GDStadiumBGObjects2= [];
gdjs.metehanpenaltiprojCode.GDStadiumBGObjects3= [];
gdjs.metehanpenaltiprojCode.GDStadiumBGObjects4= [];
gdjs.metehanpenaltiprojCode.GDGrassObjects1= [];
gdjs.metehanpenaltiprojCode.GDGrassObjects2= [];
gdjs.metehanpenaltiprojCode.GDGrassObjects3= [];
gdjs.metehanpenaltiprojCode.GDGrassObjects4= [];
gdjs.metehanpenaltiprojCode.GDGoalNetObjects1= [];
gdjs.metehanpenaltiprojCode.GDGoalNetObjects2= [];
gdjs.metehanpenaltiprojCode.GDGoalNetObjects3= [];
gdjs.metehanpenaltiprojCode.GDGoalNetObjects4= [];
gdjs.metehanpenaltiprojCode.GDKeeperObjects1= [];
gdjs.metehanpenaltiprojCode.GDKeeperObjects2= [];
gdjs.metehanpenaltiprojCode.GDKeeperObjects3= [];
gdjs.metehanpenaltiprojCode.GDKeeperObjects4= [];
gdjs.metehanpenaltiprojCode.GDBallObjects1= [];
gdjs.metehanpenaltiprojCode.GDBallObjects2= [];
gdjs.metehanpenaltiprojCode.GDBallObjects3= [];
gdjs.metehanpenaltiprojCode.GDBallObjects4= [];
gdjs.metehanpenaltiprojCode.GDPenaltyLinesObjects1= [];
gdjs.metehanpenaltiprojCode.GDPenaltyLinesObjects2= [];
gdjs.metehanpenaltiprojCode.GDPenaltyLinesObjects3= [];
gdjs.metehanpenaltiprojCode.GDPenaltyLinesObjects4= [];
gdjs.metehanpenaltiprojCode.GDGoalZoneObjects1= [];
gdjs.metehanpenaltiprojCode.GDGoalZoneObjects2= [];
gdjs.metehanpenaltiprojCode.GDGoalZoneObjects3= [];
gdjs.metehanpenaltiprojCode.GDGoalZoneObjects4= [];
gdjs.metehanpenaltiprojCode.GDScoreCounterObjects1= [];
gdjs.metehanpenaltiprojCode.GDScoreCounterObjects2= [];
gdjs.metehanpenaltiprojCode.GDScoreCounterObjects3= [];
gdjs.metehanpenaltiprojCode.GDScoreCounterObjects4= [];
gdjs.metehanpenaltiprojCode.GDShotTextObjects1= [];
gdjs.metehanpenaltiprojCode.GDShotTextObjects2= [];
gdjs.metehanpenaltiprojCode.GDShotTextObjects3= [];
gdjs.metehanpenaltiprojCode.GDShotTextObjects4= [];
gdjs.metehanpenaltiprojCode.GDHintTextObjects1= [];
gdjs.metehanpenaltiprojCode.GDHintTextObjects2= [];
gdjs.metehanpenaltiprojCode.GDHintTextObjects3= [];
gdjs.metehanpenaltiprojCode.GDHintTextObjects4= [];
gdjs.metehanpenaltiprojCode.GDResultTextObjects1= [];
gdjs.metehanpenaltiprojCode.GDResultTextObjects2= [];
gdjs.metehanpenaltiprojCode.GDResultTextObjects3= [];
gdjs.metehanpenaltiprojCode.GDResultTextObjects4= [];
gdjs.metehanpenaltiprojCode.GDEndTitleTextObjects1= [];
gdjs.metehanpenaltiprojCode.GDEndTitleTextObjects2= [];
gdjs.metehanpenaltiprojCode.GDEndTitleTextObjects3= [];
gdjs.metehanpenaltiprojCode.GDEndTitleTextObjects4= [];
gdjs.metehanpenaltiprojCode.GDEndScoreTextObjects1= [];
gdjs.metehanpenaltiprojCode.GDEndScoreTextObjects2= [];
gdjs.metehanpenaltiprojCode.GDEndScoreTextObjects3= [];
gdjs.metehanpenaltiprojCode.GDEndScoreTextObjects4= [];
gdjs.metehanpenaltiprojCode.GDEndPanelObjects1= [];
gdjs.metehanpenaltiprojCode.GDEndPanelObjects2= [];
gdjs.metehanpenaltiprojCode.GDEndPanelObjects3= [];
gdjs.metehanpenaltiprojCode.GDEndPanelObjects4= [];
gdjs.metehanpenaltiprojCode.GDRestartButtonObjects1= [];
gdjs.metehanpenaltiprojCode.GDRestartButtonObjects2= [];
gdjs.metehanpenaltiprojCode.GDRestartButtonObjects3= [];
gdjs.metehanpenaltiprojCode.GDRestartButtonObjects4= [];
gdjs.metehanpenaltiprojCode.GDDebugTextObjects1= [];
gdjs.metehanpenaltiprojCode.GDDebugTextObjects2= [];
gdjs.metehanpenaltiprojCode.GDDebugTextObjects3= [];
gdjs.metehanpenaltiprojCode.GDDebugTextObjects4= [];


gdjs.metehanpenaltiprojCode.mapOfGDgdjs_9546metehanpenaltiprojCode_9546GDGoalZoneObjects1Objects = Hashtable.newFrom({"GoalZone": gdjs.metehanpenaltiprojCode.GDGoalZoneObjects1});
gdjs.metehanpenaltiprojCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(3).getAsNumber() == 1);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Keeper"), gdjs.metehanpenaltiprojCode.GDKeeperObjects2);
{for(var i = 0, len = gdjs.metehanpenaltiprojCode.GDKeeperObjects2.length ;i < len;++i) {
    gdjs.metehanpenaltiprojCode.GDKeeperObjects2[i].getBehavior("Tween").addObjectPositionXTween2("keeperX", 273, runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 0.45, false);
}
}
{for(var i = 0, len = gdjs.metehanpenaltiprojCode.GDKeeperObjects2.length ;i < len;++i) {
    gdjs.metehanpenaltiprojCode.GDKeeperObjects2[i].getBehavior("Tween").addObjectPositionYTween2("keeperY", 25, runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 0.45, false);
}
}
{for(var i = 0, len = gdjs.metehanpenaltiprojCode.GDKeeperObjects2.length ;i < len;++i) {
    gdjs.metehanpenaltiprojCode.GDKeeperObjects2[i].getBehavior("Tween").addObjectAngleTween2("keeperAngle", -55, runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 0.45, false);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(3).getAsNumber() == 2);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Keeper"), gdjs.metehanpenaltiprojCode.GDKeeperObjects2);
{for(var i = 0, len = gdjs.metehanpenaltiprojCode.GDKeeperObjects2.length ;i < len;++i) {
    gdjs.metehanpenaltiprojCode.GDKeeperObjects2[i].getBehavior("Tween").addObjectPositionXTween2("keeperX", 560, runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 0.45, false);
}
}
{for(var i = 0, len = gdjs.metehanpenaltiprojCode.GDKeeperObjects2.length ;i < len;++i) {
    gdjs.metehanpenaltiprojCode.GDKeeperObjects2[i].getBehavior("Tween").addObjectPositionYTween2("keeperY", 25, runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 0.45, false);
}
}
{for(var i = 0, len = gdjs.metehanpenaltiprojCode.GDKeeperObjects2.length ;i < len;++i) {
    gdjs.metehanpenaltiprojCode.GDKeeperObjects2[i].getBehavior("Tween").addObjectAngleTween2("keeperAngle", 0, runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 0.45, false);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(3).getAsNumber() == 3);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Keeper"), gdjs.metehanpenaltiprojCode.GDKeeperObjects2);
{for(var i = 0, len = gdjs.metehanpenaltiprojCode.GDKeeperObjects2.length ;i < len;++i) {
    gdjs.metehanpenaltiprojCode.GDKeeperObjects2[i].getBehavior("Tween").addObjectPositionXTween2("keeperX", 847, runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 0.45, false);
}
}
{for(var i = 0, len = gdjs.metehanpenaltiprojCode.GDKeeperObjects2.length ;i < len;++i) {
    gdjs.metehanpenaltiprojCode.GDKeeperObjects2[i].getBehavior("Tween").addObjectPositionYTween2("keeperY", 25, runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 0.45, false);
}
}
{for(var i = 0, len = gdjs.metehanpenaltiprojCode.GDKeeperObjects2.length ;i < len;++i) {
    gdjs.metehanpenaltiprojCode.GDKeeperObjects2[i].getBehavior("Tween").addObjectAngleTween2("keeperAngle", 55, runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 0.45, false);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(3).getAsNumber() == 4);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Keeper"), gdjs.metehanpenaltiprojCode.GDKeeperObjects2);
{for(var i = 0, len = gdjs.metehanpenaltiprojCode.GDKeeperObjects2.length ;i < len;++i) {
    gdjs.metehanpenaltiprojCode.GDKeeperObjects2[i].getBehavior("Tween").addObjectPositionXTween2("keeperX", 273, runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 0.45, false);
}
}
{for(var i = 0, len = gdjs.metehanpenaltiprojCode.GDKeeperObjects2.length ;i < len;++i) {
    gdjs.metehanpenaltiprojCode.GDKeeperObjects2[i].getBehavior("Tween").addObjectPositionYTween2("keeperY", 125, runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 0.45, false);
}
}
{for(var i = 0, len = gdjs.metehanpenaltiprojCode.GDKeeperObjects2.length ;i < len;++i) {
    gdjs.metehanpenaltiprojCode.GDKeeperObjects2[i].getBehavior("Tween").addObjectAngleTween2("keeperAngle", -55, runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 0.45, false);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(3).getAsNumber() == 5);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Keeper"), gdjs.metehanpenaltiprojCode.GDKeeperObjects2);
{for(var i = 0, len = gdjs.metehanpenaltiprojCode.GDKeeperObjects2.length ;i < len;++i) {
    gdjs.metehanpenaltiprojCode.GDKeeperObjects2[i].getBehavior("Tween").addObjectPositionXTween2("keeperX", 560, runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 0.45, false);
}
}
{for(var i = 0, len = gdjs.metehanpenaltiprojCode.GDKeeperObjects2.length ;i < len;++i) {
    gdjs.metehanpenaltiprojCode.GDKeeperObjects2[i].getBehavior("Tween").addObjectPositionYTween2("keeperY", 125, runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 0.45, false);
}
}
{for(var i = 0, len = gdjs.metehanpenaltiprojCode.GDKeeperObjects2.length ;i < len;++i) {
    gdjs.metehanpenaltiprojCode.GDKeeperObjects2[i].getBehavior("Tween").addObjectAngleTween2("keeperAngle", 0, runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 0.45, false);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(3).getAsNumber() == 6);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Keeper"), gdjs.metehanpenaltiprojCode.GDKeeperObjects2);
{for(var i = 0, len = gdjs.metehanpenaltiprojCode.GDKeeperObjects2.length ;i < len;++i) {
    gdjs.metehanpenaltiprojCode.GDKeeperObjects2[i].getBehavior("Tween").addObjectPositionXTween2("keeperX", 847, runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 0.45, false);
}
}
{for(var i = 0, len = gdjs.metehanpenaltiprojCode.GDKeeperObjects2.length ;i < len;++i) {
    gdjs.metehanpenaltiprojCode.GDKeeperObjects2[i].getBehavior("Tween").addObjectPositionYTween2("keeperY", 125, runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 0.45, false);
}
}
{for(var i = 0, len = gdjs.metehanpenaltiprojCode.GDKeeperObjects2.length ;i < len;++i) {
    gdjs.metehanpenaltiprojCode.GDKeeperObjects2[i].getBehavior("Tween").addObjectAngleTween2("keeperAngle", 55, runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 0.45, false);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(3).getAsNumber() == 7);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Keeper"), gdjs.metehanpenaltiprojCode.GDKeeperObjects2);
{for(var i = 0, len = gdjs.metehanpenaltiprojCode.GDKeeperObjects2.length ;i < len;++i) {
    gdjs.metehanpenaltiprojCode.GDKeeperObjects2[i].getBehavior("Tween").addObjectPositionXTween2("keeperX", 273, runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 0.45, false);
}
}
{for(var i = 0, len = gdjs.metehanpenaltiprojCode.GDKeeperObjects2.length ;i < len;++i) {
    gdjs.metehanpenaltiprojCode.GDKeeperObjects2[i].getBehavior("Tween").addObjectPositionYTween2("keeperY", 225, runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 0.45, false);
}
}
{for(var i = 0, len = gdjs.metehanpenaltiprojCode.GDKeeperObjects2.length ;i < len;++i) {
    gdjs.metehanpenaltiprojCode.GDKeeperObjects2[i].getBehavior("Tween").addObjectAngleTween2("keeperAngle", -35, runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 0.45, false);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(3).getAsNumber() == 8);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Keeper"), gdjs.metehanpenaltiprojCode.GDKeeperObjects2);
{for(var i = 0, len = gdjs.metehanpenaltiprojCode.GDKeeperObjects2.length ;i < len;++i) {
    gdjs.metehanpenaltiprojCode.GDKeeperObjects2[i].getBehavior("Tween").addObjectPositionXTween2("keeperX", 560, runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 0.45, false);
}
}
{for(var i = 0, len = gdjs.metehanpenaltiprojCode.GDKeeperObjects2.length ;i < len;++i) {
    gdjs.metehanpenaltiprojCode.GDKeeperObjects2[i].getBehavior("Tween").addObjectPositionYTween2("keeperY", 225, runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 0.45, false);
}
}
{for(var i = 0, len = gdjs.metehanpenaltiprojCode.GDKeeperObjects2.length ;i < len;++i) {
    gdjs.metehanpenaltiprojCode.GDKeeperObjects2[i].getBehavior("Tween").addObjectAngleTween2("keeperAngle", 0, runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 0.45, false);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(3).getAsNumber() == 9);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Keeper"), gdjs.metehanpenaltiprojCode.GDKeeperObjects2);
{for(var i = 0, len = gdjs.metehanpenaltiprojCode.GDKeeperObjects2.length ;i < len;++i) {
    gdjs.metehanpenaltiprojCode.GDKeeperObjects2[i].getBehavior("Tween").addObjectPositionXTween2("keeperX", 847, runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 0.45, false);
}
}
{for(var i = 0, len = gdjs.metehanpenaltiprojCode.GDKeeperObjects2.length ;i < len;++i) {
    gdjs.metehanpenaltiprojCode.GDKeeperObjects2[i].getBehavior("Tween").addObjectPositionYTween2("keeperY", 225, runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 0.45, false);
}
}
{for(var i = 0, len = gdjs.metehanpenaltiprojCode.GDKeeperObjects2.length ;i < len;++i) {
    gdjs.metehanpenaltiprojCode.GDKeeperObjects2[i].getBehavior("Tween").addObjectAngleTween2("keeperAngle", 35, runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 0.45, false);
}
}
}

}


{


let isConditionTrue_0 = false;
{
}

}


};gdjs.metehanpenaltiprojCode.eventsList1 = function(runtimeScene) {
{

let elseEventsChainSatisfied = false;

{


elseEventsChainSatisfied = false;
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(3).getAsNumber() == runtimeScene.getScene().getVariables().getFromIndex(2).getAsNumber());
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("ResultText"), gdjs.metehanpenaltiprojCode.GDResultTextObjects2);
{for(var i = 0, len = gdjs.metehanpenaltiprojCode.GDResultTextObjects2.length ;i < len;++i) {
    gdjs.metehanpenaltiprojCode.GDResultTextObjects2[i].getBehavior("Text").setText("KURTARIŞ!");
}
}
{for(var i = 0, len = gdjs.metehanpenaltiprojCode.GDResultTextObjects2.length ;i < len;++i) {
    gdjs.metehanpenaltiprojCode.GDResultTextObjects2[i].hide(false);
}
}
elseEventsChainSatisfied = true;
}

}


{


if (!elseEventsChainSatisfied) {
let isConditionTrue_0 = false;
if (!elseEventsChainSatisfied) {
gdjs.copyArray(runtimeScene.getObjects("ResultText"), gdjs.metehanpenaltiprojCode.GDResultTextObjects1);
gdjs.copyArray(runtimeScene.getObjects("ScoreCounter"), gdjs.metehanpenaltiprojCode.GDScoreCounterObjects1);
{for(var i = 0, len = gdjs.metehanpenaltiprojCode.GDResultTextObjects1.length ;i < len;++i) {
    gdjs.metehanpenaltiprojCode.GDResultTextObjects1[i].getBehavior("Text").setText("GOL!");
}
}
{for(var i = 0, len = gdjs.metehanpenaltiprojCode.GDResultTextObjects1.length ;i < len;++i) {
    gdjs.metehanpenaltiprojCode.GDResultTextObjects1[i].hide(false);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(6).add(1);
}
{for(var i = 0, len = gdjs.metehanpenaltiprojCode.GDScoreCounterObjects1.length ;i < len;++i) {
    gdjs.metehanpenaltiprojCode.GDScoreCounterObjects1[i].SetScore(gdjs.metehanpenaltiprojCode.GDScoreCounterObjects1[i].Score(null) + (1), null);
}
}
elseEventsChainSatisfied = true;
}
}

}

}

};gdjs.metehanpenaltiprojCode.eventsList2 = function(runtimeScene) {
{

let elseEventsChainSatisfied = false;

{


elseEventsChainSatisfied = false;
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(6).getAsNumber() >= 3);
}
if (isConditionTrue_0) {
gdjs.copyArray(gdjs.metehanpenaltiprojCode.GDEndTitleTextObjects2, gdjs.metehanpenaltiprojCode.GDEndTitleTextObjects3);

{for(var i = 0, len = gdjs.metehanpenaltiprojCode.GDEndTitleTextObjects3.length ;i < len;++i) {
    gdjs.metehanpenaltiprojCode.GDEndTitleTextObjects3[i].getBehavior("Text").setText("Kazandın!");
}
}
elseEventsChainSatisfied = true;
}

}


{


if (!elseEventsChainSatisfied) {
let isConditionTrue_0 = false;
if (!elseEventsChainSatisfied) {
/* Reuse gdjs.metehanpenaltiprojCode.GDEndTitleTextObjects2 */
{for(var i = 0, len = gdjs.metehanpenaltiprojCode.GDEndTitleTextObjects2.length ;i < len;++i) {
    gdjs.metehanpenaltiprojCode.GDEndTitleTextObjects2[i].getBehavior("Text").setText("Kaybettin!");
}
}
elseEventsChainSatisfied = true;
}
}

}

}

};gdjs.metehanpenaltiprojCode.eventsList3 = function(runtimeScene) {
{

let elseEventsChainSatisfied = false;

{


elseEventsChainSatisfied = false;
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(5).getAsNumber() > 5);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("EndPanel"), gdjs.metehanpenaltiprojCode.GDEndPanelObjects2);
gdjs.copyArray(runtimeScene.getObjects("EndScoreText"), gdjs.metehanpenaltiprojCode.GDEndScoreTextObjects2);
gdjs.copyArray(runtimeScene.getObjects("EndTitleText"), gdjs.metehanpenaltiprojCode.GDEndTitleTextObjects2);
gdjs.copyArray(runtimeScene.getObjects("RestartButton"), gdjs.metehanpenaltiprojCode.GDRestartButtonObjects2);
{runtimeScene.getScene().getVariables().getFromIndex(4).setString("finished");
}
{for(var i = 0, len = gdjs.metehanpenaltiprojCode.GDEndScoreTextObjects2.length ;i < len;++i) {
    gdjs.metehanpenaltiprojCode.GDEndScoreTextObjects2[i].getBehavior("Text").setText("Skorun: " + gdjs.evtTools.common.toString(runtimeScene.getScene().getVariables().getFromIndex(6).getAsNumber()) + "/5");
}
}
{for(var i = 0, len = gdjs.metehanpenaltiprojCode.GDEndPanelObjects2.length ;i < len;++i) {
    gdjs.metehanpenaltiprojCode.GDEndPanelObjects2[i].hide(false);
}
}
{for(var i = 0, len = gdjs.metehanpenaltiprojCode.GDEndTitleTextObjects2.length ;i < len;++i) {
    gdjs.metehanpenaltiprojCode.GDEndTitleTextObjects2[i].hide(false);
}
}
{for(var i = 0, len = gdjs.metehanpenaltiprojCode.GDEndScoreTextObjects2.length ;i < len;++i) {
    gdjs.metehanpenaltiprojCode.GDEndScoreTextObjects2[i].hide(false);
}
}
{for(var i = 0, len = gdjs.metehanpenaltiprojCode.GDRestartButtonObjects2.length ;i < len;++i) {
    gdjs.metehanpenaltiprojCode.GDRestartButtonObjects2[i].hide(false);
}
}

{ //Subevents
gdjs.metehanpenaltiprojCode.eventsList2(runtimeScene);} //End of subevents
elseEventsChainSatisfied = true;
}

}


{


if (!elseEventsChainSatisfied) {
let isConditionTrue_0 = false;
if (!elseEventsChainSatisfied) {
gdjs.copyArray(runtimeScene.getObjects("ShotText"), gdjs.metehanpenaltiprojCode.GDShotTextObjects1);
{runtimeScene.getScene().getVariables().getFromIndex(4).setString("ready");
}
{for(var i = 0, len = gdjs.metehanpenaltiprojCode.GDShotTextObjects1.length ;i < len;++i) {
    gdjs.metehanpenaltiprojCode.GDShotTextObjects1[i].getBehavior("Text").setText("Penaltı: " + gdjs.evtTools.common.toString(runtimeScene.getScene().getVariables().getFromIndex(5).getAsNumber()) + "/5");
}
}
elseEventsChainSatisfied = true;
}
}

}

}

};gdjs.metehanpenaltiprojCode.eventsList4 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("EndPanel"), gdjs.metehanpenaltiprojCode.GDEndPanelObjects1);
gdjs.copyArray(runtimeScene.getObjects("EndScoreText"), gdjs.metehanpenaltiprojCode.GDEndScoreTextObjects1);
gdjs.copyArray(runtimeScene.getObjects("EndTitleText"), gdjs.metehanpenaltiprojCode.GDEndTitleTextObjects1);
gdjs.copyArray(runtimeScene.getObjects("RestartButton"), gdjs.metehanpenaltiprojCode.GDRestartButtonObjects1);
gdjs.copyArray(runtimeScene.getObjects("ResultText"), gdjs.metehanpenaltiprojCode.GDResultTextObjects1);
gdjs.copyArray(runtimeScene.getObjects("ScoreCounter"), gdjs.metehanpenaltiprojCode.GDScoreCounterObjects1);
gdjs.copyArray(runtimeScene.getObjects("ShotText"), gdjs.metehanpenaltiprojCode.GDShotTextObjects1);
{runtimeScene.getScene().getVariables().getFromIndex(6).setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(5).setNumber(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(4).setString("ready");
}
{for(var i = 0, len = gdjs.metehanpenaltiprojCode.GDScoreCounterObjects1.length ;i < len;++i) {
    gdjs.metehanpenaltiprojCode.GDScoreCounterObjects1[i].SetScore(0, null);
}
}
{for(var i = 0, len = gdjs.metehanpenaltiprojCode.GDRestartButtonObjects1.length ;i < len;++i) {
    gdjs.metehanpenaltiprojCode.GDRestartButtonObjects1[i].SetLabelTextOp("Tekrar Oyna", null);
}
}
{for(var i = 0, len = gdjs.metehanpenaltiprojCode.GDShotTextObjects1.length ;i < len;++i) {
    gdjs.metehanpenaltiprojCode.GDShotTextObjects1[i].getBehavior("Text").setText("Penaltı: 1/5");
}
}
{for(var i = 0, len = gdjs.metehanpenaltiprojCode.GDResultTextObjects1.length ;i < len;++i) {
    gdjs.metehanpenaltiprojCode.GDResultTextObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.metehanpenaltiprojCode.GDEndPanelObjects1.length ;i < len;++i) {
    gdjs.metehanpenaltiprojCode.GDEndPanelObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.metehanpenaltiprojCode.GDEndTitleTextObjects1.length ;i < len;++i) {
    gdjs.metehanpenaltiprojCode.GDEndTitleTextObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.metehanpenaltiprojCode.GDEndScoreTextObjects1.length ;i < len;++i) {
    gdjs.metehanpenaltiprojCode.GDEndScoreTextObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.metehanpenaltiprojCode.GDRestartButtonObjects1.length ;i < len;++i) {
    gdjs.metehanpenaltiprojCode.GDRestartButtonObjects1[i].hide();
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("GoalZone"), gdjs.metehanpenaltiprojCode.GDGoalZoneObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(4).getAsString() == "ready");
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.metehanpenaltiprojCode.mapOfGDgdjs_9546metehanpenaltiprojCode_9546GDGoalZoneObjects1Objects, runtimeScene, true, false, true);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_0 = false;
{
isConditionTrue_1 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
isConditionTrue_1 = gdjs.evtTools.input.hasAnyTouchOrMouseStarted(runtimeScene);
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
}
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.metehanpenaltiprojCode.GDGoalZoneObjects1 */
{runtimeScene.getScene().getVariables().getFromIndex(2).setNumber(((gdjs.metehanpenaltiprojCode.GDGoalZoneObjects1.length === 0 ) ? gdjs.VariablesContainer.badVariablesContainer : gdjs.metehanpenaltiprojCode.GDGoalZoneObjects1[0].getVariables()).getFromIndex(0).getAsNumber());
}
{runtimeScene.getScene().getVariables().getFromIndex(1).setNumber(gdjs.evtTools.input.getCursorX(runtimeScene, "", 0) - 21);
}
{runtimeScene.getScene().getVariables().getFromIndex(0).setNumber(gdjs.evtTools.input.getCursorY(runtimeScene, "", 0) - 21);
}
{runtimeScene.getScene().getVariables().getFromIndex(4).setString("aimed");
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(4).getAsString() == "aimed");
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Ball"), gdjs.metehanpenaltiprojCode.GDBallObjects1);
{runtimeScene.getScene().getVariables().getFromIndex(4).setString("shooting");
}
{runtimeScene.getScene().getVariables().getFromIndex(3).setNumber(gdjs.randomInRange(1, 8));
}
{for(var i = 0, len = gdjs.metehanpenaltiprojCode.GDBallObjects1.length ;i < len;++i) {
    gdjs.metehanpenaltiprojCode.GDBallObjects1[i].getBehavior("Tween").addObjectPositionXTween2("ballX", runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber(), runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 0.45, false);
}
}
{for(var i = 0, len = gdjs.metehanpenaltiprojCode.GDBallObjects1.length ;i < len;++i) {
    gdjs.metehanpenaltiprojCode.GDBallObjects1[i].getBehavior("Tween").addObjectPositionYTween2("ballY", runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber(), runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 0.45, false);
}
}
{for(var i = 0, len = gdjs.metehanpenaltiprojCode.GDBallObjects1.length ;i < len;++i) {
    gdjs.metehanpenaltiprojCode.GDBallObjects1[i].getBehavior("Tween").addObjectScaleTween3("ballScale", 0.35, runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 0.45, false, true);
}
}
{for(var i = 0, len = gdjs.metehanpenaltiprojCode.GDBallObjects1.length ;i < len;++i) {
    gdjs.metehanpenaltiprojCode.GDBallObjects1[i].getBehavior("Tween").addObjectAngleTween2("ballAngle", 180, runtimeScene.getGame().getNamedEasingsManager().resolve("easeOutQuad", ""), 0.45, false);
}
}

{ //Subevents
gdjs.metehanpenaltiprojCode.eventsList0(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Ball"), gdjs.metehanpenaltiprojCode.GDBallObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(4).getAsString() == "shooting");
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.metehanpenaltiprojCode.GDBallObjects1.length;i<l;++i) {
    if ( gdjs.metehanpenaltiprojCode.GDBallObjects1[i].getBehavior("Tween").hasFinished("ballX") ) {
        isConditionTrue_0 = true;
        gdjs.metehanpenaltiprojCode.GDBallObjects1[k] = gdjs.metehanpenaltiprojCode.GDBallObjects1[i];
        ++k;
    }
}
gdjs.metehanpenaltiprojCode.GDBallObjects1.length = k;
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("DebugText"), gdjs.metehanpenaltiprojCode.GDDebugTextObjects1);
{runtimeScene.getScene().getVariables().getFromIndex(4).setString("result");
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "ResultTimer");
}
{for(var i = 0, len = gdjs.metehanpenaltiprojCode.GDDebugTextObjects1.length ;i < len;++i) {
    gdjs.metehanpenaltiprojCode.GDDebugTextObjects1[i].getBehavior("Text").setText("Kaleci: " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(3))) + " | Şut: " + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(2))));
}
}

{ //Subevents
gdjs.metehanpenaltiprojCode.eventsList1(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(4).getAsString() == "result");
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "ResultTimer") > 1.4;
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Ball"), gdjs.metehanpenaltiprojCode.GDBallObjects1);
gdjs.copyArray(runtimeScene.getObjects("Keeper"), gdjs.metehanpenaltiprojCode.GDKeeperObjects1);
gdjs.copyArray(runtimeScene.getObjects("ResultText"), gdjs.metehanpenaltiprojCode.GDResultTextObjects1);
{for(var i = 0, len = gdjs.metehanpenaltiprojCode.GDResultTextObjects1.length ;i < len;++i) {
    gdjs.metehanpenaltiprojCode.GDResultTextObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.metehanpenaltiprojCode.GDBallObjects1.length ;i < len;++i) {
    gdjs.metehanpenaltiprojCode.GDBallObjects1[i].setPosition(580,560);
}
}
{for(var i = 0, len = gdjs.metehanpenaltiprojCode.GDBallObjects1.length ;i < len;++i) {
    gdjs.metehanpenaltiprojCode.GDBallObjects1[i].setAngle(0);
}
}
{for(var i = 0, len = gdjs.metehanpenaltiprojCode.GDBallObjects1.length ;i < len;++i) {
    gdjs.metehanpenaltiprojCode.GDBallObjects1[i].getBehavior("Tween").addObjectScaleTween3("ballScale", 1, runtimeScene.getGame().getNamedEasingsManager().resolve("linear", ""), 0.25, false, true);
}
}
{for(var i = 0, len = gdjs.metehanpenaltiprojCode.GDKeeperObjects1.length ;i < len;++i) {
    gdjs.metehanpenaltiprojCode.GDKeeperObjects1[i].setPosition(560,170);
}
}
{for(var i = 0, len = gdjs.metehanpenaltiprojCode.GDKeeperObjects1.length ;i < len;++i) {
    gdjs.metehanpenaltiprojCode.GDKeeperObjects1[i].setAngle(0);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(5).add(1);
}

{ //Subevents
gdjs.metehanpenaltiprojCode.eventsList3(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("RestartButton"), gdjs.metehanpenaltiprojCode.GDRestartButtonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(4).getAsString() == "finished");
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.metehanpenaltiprojCode.GDRestartButtonObjects1.length;i<l;++i) {
    if ( gdjs.metehanpenaltiprojCode.GDRestartButtonObjects1[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.metehanpenaltiprojCode.GDRestartButtonObjects1[k] = gdjs.metehanpenaltiprojCode.GDRestartButtonObjects1[i];
        ++k;
    }
}
gdjs.metehanpenaltiprojCode.GDRestartButtonObjects1.length = k;
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("EndPanel"), gdjs.metehanpenaltiprojCode.GDEndPanelObjects1);
gdjs.copyArray(runtimeScene.getObjects("EndScoreText"), gdjs.metehanpenaltiprojCode.GDEndScoreTextObjects1);
gdjs.copyArray(runtimeScene.getObjects("EndTitleText"), gdjs.metehanpenaltiprojCode.GDEndTitleTextObjects1);
/* Reuse gdjs.metehanpenaltiprojCode.GDRestartButtonObjects1 */
gdjs.copyArray(runtimeScene.getObjects("ScoreCounter"), gdjs.metehanpenaltiprojCode.GDScoreCounterObjects1);
gdjs.copyArray(runtimeScene.getObjects("ShotText"), gdjs.metehanpenaltiprojCode.GDShotTextObjects1);
{runtimeScene.getScene().getVariables().getFromIndex(6).setNumber(0);
}
{runtimeScene.getScene().getVariables().getFromIndex(5).setNumber(1);
}
{runtimeScene.getScene().getVariables().getFromIndex(4).setString("ready");
}
{for(var i = 0, len = gdjs.metehanpenaltiprojCode.GDScoreCounterObjects1.length ;i < len;++i) {
    gdjs.metehanpenaltiprojCode.GDScoreCounterObjects1[i].SetScore(0, null);
}
}
{for(var i = 0, len = gdjs.metehanpenaltiprojCode.GDShotTextObjects1.length ;i < len;++i) {
    gdjs.metehanpenaltiprojCode.GDShotTextObjects1[i].getBehavior("Text").setText("Penaltı: 1/5");
}
}
{for(var i = 0, len = gdjs.metehanpenaltiprojCode.GDEndPanelObjects1.length ;i < len;++i) {
    gdjs.metehanpenaltiprojCode.GDEndPanelObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.metehanpenaltiprojCode.GDEndTitleTextObjects1.length ;i < len;++i) {
    gdjs.metehanpenaltiprojCode.GDEndTitleTextObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.metehanpenaltiprojCode.GDEndScoreTextObjects1.length ;i < len;++i) {
    gdjs.metehanpenaltiprojCode.GDEndScoreTextObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.metehanpenaltiprojCode.GDRestartButtonObjects1.length ;i < len;++i) {
    gdjs.metehanpenaltiprojCode.GDRestartButtonObjects1[i].hide();
}
}
}

}


};

gdjs.metehanpenaltiprojCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.metehanpenaltiprojCode.GDStadiumBGObjects1.length = 0;
gdjs.metehanpenaltiprojCode.GDStadiumBGObjects2.length = 0;
gdjs.metehanpenaltiprojCode.GDStadiumBGObjects3.length = 0;
gdjs.metehanpenaltiprojCode.GDStadiumBGObjects4.length = 0;
gdjs.metehanpenaltiprojCode.GDGrassObjects1.length = 0;
gdjs.metehanpenaltiprojCode.GDGrassObjects2.length = 0;
gdjs.metehanpenaltiprojCode.GDGrassObjects3.length = 0;
gdjs.metehanpenaltiprojCode.GDGrassObjects4.length = 0;
gdjs.metehanpenaltiprojCode.GDGoalNetObjects1.length = 0;
gdjs.metehanpenaltiprojCode.GDGoalNetObjects2.length = 0;
gdjs.metehanpenaltiprojCode.GDGoalNetObjects3.length = 0;
gdjs.metehanpenaltiprojCode.GDGoalNetObjects4.length = 0;
gdjs.metehanpenaltiprojCode.GDKeeperObjects1.length = 0;
gdjs.metehanpenaltiprojCode.GDKeeperObjects2.length = 0;
gdjs.metehanpenaltiprojCode.GDKeeperObjects3.length = 0;
gdjs.metehanpenaltiprojCode.GDKeeperObjects4.length = 0;
gdjs.metehanpenaltiprojCode.GDBallObjects1.length = 0;
gdjs.metehanpenaltiprojCode.GDBallObjects2.length = 0;
gdjs.metehanpenaltiprojCode.GDBallObjects3.length = 0;
gdjs.metehanpenaltiprojCode.GDBallObjects4.length = 0;
gdjs.metehanpenaltiprojCode.GDPenaltyLinesObjects1.length = 0;
gdjs.metehanpenaltiprojCode.GDPenaltyLinesObjects2.length = 0;
gdjs.metehanpenaltiprojCode.GDPenaltyLinesObjects3.length = 0;
gdjs.metehanpenaltiprojCode.GDPenaltyLinesObjects4.length = 0;
gdjs.metehanpenaltiprojCode.GDGoalZoneObjects1.length = 0;
gdjs.metehanpenaltiprojCode.GDGoalZoneObjects2.length = 0;
gdjs.metehanpenaltiprojCode.GDGoalZoneObjects3.length = 0;
gdjs.metehanpenaltiprojCode.GDGoalZoneObjects4.length = 0;
gdjs.metehanpenaltiprojCode.GDScoreCounterObjects1.length = 0;
gdjs.metehanpenaltiprojCode.GDScoreCounterObjects2.length = 0;
gdjs.metehanpenaltiprojCode.GDScoreCounterObjects3.length = 0;
gdjs.metehanpenaltiprojCode.GDScoreCounterObjects4.length = 0;
gdjs.metehanpenaltiprojCode.GDShotTextObjects1.length = 0;
gdjs.metehanpenaltiprojCode.GDShotTextObjects2.length = 0;
gdjs.metehanpenaltiprojCode.GDShotTextObjects3.length = 0;
gdjs.metehanpenaltiprojCode.GDShotTextObjects4.length = 0;
gdjs.metehanpenaltiprojCode.GDHintTextObjects1.length = 0;
gdjs.metehanpenaltiprojCode.GDHintTextObjects2.length = 0;
gdjs.metehanpenaltiprojCode.GDHintTextObjects3.length = 0;
gdjs.metehanpenaltiprojCode.GDHintTextObjects4.length = 0;
gdjs.metehanpenaltiprojCode.GDResultTextObjects1.length = 0;
gdjs.metehanpenaltiprojCode.GDResultTextObjects2.length = 0;
gdjs.metehanpenaltiprojCode.GDResultTextObjects3.length = 0;
gdjs.metehanpenaltiprojCode.GDResultTextObjects4.length = 0;
gdjs.metehanpenaltiprojCode.GDEndTitleTextObjects1.length = 0;
gdjs.metehanpenaltiprojCode.GDEndTitleTextObjects2.length = 0;
gdjs.metehanpenaltiprojCode.GDEndTitleTextObjects3.length = 0;
gdjs.metehanpenaltiprojCode.GDEndTitleTextObjects4.length = 0;
gdjs.metehanpenaltiprojCode.GDEndScoreTextObjects1.length = 0;
gdjs.metehanpenaltiprojCode.GDEndScoreTextObjects2.length = 0;
gdjs.metehanpenaltiprojCode.GDEndScoreTextObjects3.length = 0;
gdjs.metehanpenaltiprojCode.GDEndScoreTextObjects4.length = 0;
gdjs.metehanpenaltiprojCode.GDEndPanelObjects1.length = 0;
gdjs.metehanpenaltiprojCode.GDEndPanelObjects2.length = 0;
gdjs.metehanpenaltiprojCode.GDEndPanelObjects3.length = 0;
gdjs.metehanpenaltiprojCode.GDEndPanelObjects4.length = 0;
gdjs.metehanpenaltiprojCode.GDRestartButtonObjects1.length = 0;
gdjs.metehanpenaltiprojCode.GDRestartButtonObjects2.length = 0;
gdjs.metehanpenaltiprojCode.GDRestartButtonObjects3.length = 0;
gdjs.metehanpenaltiprojCode.GDRestartButtonObjects4.length = 0;
gdjs.metehanpenaltiprojCode.GDDebugTextObjects1.length = 0;
gdjs.metehanpenaltiprojCode.GDDebugTextObjects2.length = 0;
gdjs.metehanpenaltiprojCode.GDDebugTextObjects3.length = 0;
gdjs.metehanpenaltiprojCode.GDDebugTextObjects4.length = 0;

gdjs.metehanpenaltiprojCode.eventsList4(runtimeScene);
gdjs.metehanpenaltiprojCode.GDStadiumBGObjects1.length = 0;
gdjs.metehanpenaltiprojCode.GDStadiumBGObjects2.length = 0;
gdjs.metehanpenaltiprojCode.GDStadiumBGObjects3.length = 0;
gdjs.metehanpenaltiprojCode.GDStadiumBGObjects4.length = 0;
gdjs.metehanpenaltiprojCode.GDGrassObjects1.length = 0;
gdjs.metehanpenaltiprojCode.GDGrassObjects2.length = 0;
gdjs.metehanpenaltiprojCode.GDGrassObjects3.length = 0;
gdjs.metehanpenaltiprojCode.GDGrassObjects4.length = 0;
gdjs.metehanpenaltiprojCode.GDGoalNetObjects1.length = 0;
gdjs.metehanpenaltiprojCode.GDGoalNetObjects2.length = 0;
gdjs.metehanpenaltiprojCode.GDGoalNetObjects3.length = 0;
gdjs.metehanpenaltiprojCode.GDGoalNetObjects4.length = 0;
gdjs.metehanpenaltiprojCode.GDKeeperObjects1.length = 0;
gdjs.metehanpenaltiprojCode.GDKeeperObjects2.length = 0;
gdjs.metehanpenaltiprojCode.GDKeeperObjects3.length = 0;
gdjs.metehanpenaltiprojCode.GDKeeperObjects4.length = 0;
gdjs.metehanpenaltiprojCode.GDBallObjects1.length = 0;
gdjs.metehanpenaltiprojCode.GDBallObjects2.length = 0;
gdjs.metehanpenaltiprojCode.GDBallObjects3.length = 0;
gdjs.metehanpenaltiprojCode.GDBallObjects4.length = 0;
gdjs.metehanpenaltiprojCode.GDPenaltyLinesObjects1.length = 0;
gdjs.metehanpenaltiprojCode.GDPenaltyLinesObjects2.length = 0;
gdjs.metehanpenaltiprojCode.GDPenaltyLinesObjects3.length = 0;
gdjs.metehanpenaltiprojCode.GDPenaltyLinesObjects4.length = 0;
gdjs.metehanpenaltiprojCode.GDGoalZoneObjects1.length = 0;
gdjs.metehanpenaltiprojCode.GDGoalZoneObjects2.length = 0;
gdjs.metehanpenaltiprojCode.GDGoalZoneObjects3.length = 0;
gdjs.metehanpenaltiprojCode.GDGoalZoneObjects4.length = 0;
gdjs.metehanpenaltiprojCode.GDScoreCounterObjects1.length = 0;
gdjs.metehanpenaltiprojCode.GDScoreCounterObjects2.length = 0;
gdjs.metehanpenaltiprojCode.GDScoreCounterObjects3.length = 0;
gdjs.metehanpenaltiprojCode.GDScoreCounterObjects4.length = 0;
gdjs.metehanpenaltiprojCode.GDShotTextObjects1.length = 0;
gdjs.metehanpenaltiprojCode.GDShotTextObjects2.length = 0;
gdjs.metehanpenaltiprojCode.GDShotTextObjects3.length = 0;
gdjs.metehanpenaltiprojCode.GDShotTextObjects4.length = 0;
gdjs.metehanpenaltiprojCode.GDHintTextObjects1.length = 0;
gdjs.metehanpenaltiprojCode.GDHintTextObjects2.length = 0;
gdjs.metehanpenaltiprojCode.GDHintTextObjects3.length = 0;
gdjs.metehanpenaltiprojCode.GDHintTextObjects4.length = 0;
gdjs.metehanpenaltiprojCode.GDResultTextObjects1.length = 0;
gdjs.metehanpenaltiprojCode.GDResultTextObjects2.length = 0;
gdjs.metehanpenaltiprojCode.GDResultTextObjects3.length = 0;
gdjs.metehanpenaltiprojCode.GDResultTextObjects4.length = 0;
gdjs.metehanpenaltiprojCode.GDEndTitleTextObjects1.length = 0;
gdjs.metehanpenaltiprojCode.GDEndTitleTextObjects2.length = 0;
gdjs.metehanpenaltiprojCode.GDEndTitleTextObjects3.length = 0;
gdjs.metehanpenaltiprojCode.GDEndTitleTextObjects4.length = 0;
gdjs.metehanpenaltiprojCode.GDEndScoreTextObjects1.length = 0;
gdjs.metehanpenaltiprojCode.GDEndScoreTextObjects2.length = 0;
gdjs.metehanpenaltiprojCode.GDEndScoreTextObjects3.length = 0;
gdjs.metehanpenaltiprojCode.GDEndScoreTextObjects4.length = 0;
gdjs.metehanpenaltiprojCode.GDEndPanelObjects1.length = 0;
gdjs.metehanpenaltiprojCode.GDEndPanelObjects2.length = 0;
gdjs.metehanpenaltiprojCode.GDEndPanelObjects3.length = 0;
gdjs.metehanpenaltiprojCode.GDEndPanelObjects4.length = 0;
gdjs.metehanpenaltiprojCode.GDRestartButtonObjects1.length = 0;
gdjs.metehanpenaltiprojCode.GDRestartButtonObjects2.length = 0;
gdjs.metehanpenaltiprojCode.GDRestartButtonObjects3.length = 0;
gdjs.metehanpenaltiprojCode.GDRestartButtonObjects4.length = 0;
gdjs.metehanpenaltiprojCode.GDDebugTextObjects1.length = 0;
gdjs.metehanpenaltiprojCode.GDDebugTextObjects2.length = 0;
gdjs.metehanpenaltiprojCode.GDDebugTextObjects3.length = 0;
gdjs.metehanpenaltiprojCode.GDDebugTextObjects4.length = 0;


return;

}

gdjs['metehanpenaltiprojCode'] = gdjs.metehanpenaltiprojCode;
