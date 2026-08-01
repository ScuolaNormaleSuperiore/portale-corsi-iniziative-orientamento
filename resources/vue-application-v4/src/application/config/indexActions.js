import appActionConfs from './comunicazioni_actions'

export default {
    install(actionConfs) {
        let appActions = appActionConfs;

        actionConfs = Object.assign(actionConfs,appActions)


        console.log("ACTIONCONFS",actionConfs,appActions);

        return actionConfs;
    }
}
