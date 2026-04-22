import Checkbox from "@material-ui/core/Checkbox";
import Paper from "@material-ui/core/Paper";
import { makeStyles, withStyles } from "@material-ui/core/styles";
import MaUTable from "@material-ui/core/Table";
import TableBody from "@material-ui/core/TableBody";
import TableCell from "@material-ui/core/TableCell";
import TableContainer from "@material-ui/core/TableContainer";
import TableFooter from "@material-ui/core/TableFooter";
import TableHead from "@material-ui/core/TableHead";
import TablePagination from "@material-ui/core/TablePagination";
import TableRow from "@material-ui/core/TableRow";
import TableSortLabel from "@material-ui/core/TableSortLabel";
import EditIcon from "@material-ui/icons/Edit";
import PropTypes from "prop-types";
import React from "react";
import { useDispatch } from "react-redux";
import { deleteUser } from "./../../actions/user";
import { deleteAction } from "./../../actions/goalAction";
import { deletePlan } from "./../../actions/plan";
import { deleteGoal } from "./../../actions/goal";
import {
  useGlobalFilter,
  usePagination,
  useRowSelect,
  useSortBy,
  useTable,
} from "react-table";
import { deleteLov, openModal } from "./../../actions/util";
import TablePaginationActions from "./TablePaginationActions";
import TableToolbar from "./Toolbar";
import { deleteMentor } from "../../actions/mentor";
import { deleteIntern } from "../../actions/intern";
import {
  deleteInternAction,
  deleteInternGoal,
  deleteInternPlan,
} from "../../actions/manageIntern";
import { deleteQuestion } from "../../actions/question";

const StyledTableCell = withStyles((theme) => ({
  head: {
    backgroundColor: theme.palette.common.black,
    color: theme.palette.common.white,
  },
  body: {
    fontSize: 14,
  },
}))(TableCell);

const StyledTableRow = withStyles((theme) => ({
  root: {
    "&:nth-of-type(odd)": {
      backgroundColor: theme.palette.action.hover,
    },
  },
}))(TableRow);

const useStyles = makeStyles({
  table: {
    minWidth: 700,
  },
  root: {
    color: "red",
  },
});

const IndeterminateCheckbox = React.forwardRef(
  ({ indeterminate, ...rest }, ref) => {
    const defaultRef = React.useRef();
    const resolvedRef = ref || defaultRef;

    React.useEffect(() => {
      resolvedRef.current.indeterminate = indeterminate;
    }, [resolvedRef, indeterminate]);

    return (
      <>
        <Checkbox ref={resolvedRef} {...rest} />
      </>
    );
  }
);

const EditRecord = React.forwardRef(({ indeterminate, ...rest }, ref) => {
  const defaultRef = React.useRef();
  const resolvedRef = ref || defaultRef;

  React.useEffect(() => {
    resolvedRef.current.indeterminate = indeterminate;
  }, [resolvedRef, indeterminate]);

  return (
    <>
      <EditIcon ref={resolvedRef} {...rest} />
    </>
  );
});

const inputStyle = {
  padding: 0,
  margin: 0,
  border: 0,
  background: "transparent",
};

// Create an editable cell renderer
const EditableCell = ({
  value: initialValue,
  row: { index },
  column: { id },
  updateMyData, // This is a custom function that we supplied to our table instance
}) => {
  // We need to keep and update the state of the cell normally
  const [value, setValue] = React.useState(initialValue);

  const onChange = (e) => {
    setValue(e.target.value);
  };

  // We'll only update the external data when the input is blurred
  const onBlur = () => {
    updateMyData(index, id, value);
  };

  // If the initialValue is changed externall, sync it up with our state
  React.useEffect(() => {
    setValue(initialValue);
  }, [initialValue]);

  return (
    <input
      style={inputStyle}
      value={value}
      onChange={onChange}
      onBlur={onBlur}
    />
  );
};

EditableCell.propTypes = {
  cell: PropTypes.shape({
    value: PropTypes.any.isRequired,
  }),
  row: PropTypes.shape({
    index: PropTypes.number.isRequired,
  }),
  column: PropTypes.shape({
    id: PropTypes.number.isRequired,
  }),
  updateMyData: PropTypes.func.isRequired,
};

const defaultColumn = {
  // Cell: EditableCell,
};

const EnhancedTable = ({
  columns,
  data,
  filterData,
  setData,
  setFilter,
  internDrpFilter,
  updateMyData,
  skipPageReset,
  hiddenColumns,
  title,
  planId,
}) => {
  const {
    getTableProps,
    headerGroups,
    prepareRow,
    allColumns,
    page,
    gotoPage,
    setPageSize,
    preGlobalFilteredRows,
    setGlobalFilter,
    state: { pageIndex, pageSize, selectedRowIds, globalFilter },
  } = useTable(
    {
      columns,
      data,
      defaultColumn,
      // autoResetSelectedRows: false,
      autoResetPage: !skipPageReset,
      updateMyData,
      initialState: {
        hiddenColumns: hiddenColumns,
        selectedRowIds: {},
      },
    },
    useGlobalFilter,
    useSortBy,
    usePagination,
    useRowSelect,
    (hooks) => {
      hooks.allColumns.push((columns) => [
        {
          id: "selection",
          Header: ({ getToggleAllRowsSelectedProps }) => (
            <div>
              <IndeterminateCheckbox {...getToggleAllRowsSelectedProps()} />
            </div>
          ),
          Cell: ({ row }) => (
            <IndeterminateCheckbox {...row.getToggleRowSelectedProps()} />
          ),
        },
        ...columns,
      ]);
    }
  );

  const [dataHub, setDataHub] = React.useState(filterData);

  React.useEffect(() => {
    setDataHub(filterData);
  }, [filterData]);

  // const [selectedRowId, setSelectedRowId] = React.useState({ 2: true });

  //github.com/tannerlinsley/react-table/issues/2776
  //react-table.tanstack.com/docs/api/useRowSelect
  //stackoverflow.com/questions/60849890/react-table-radio-input-for-userowselect
  // https: console.log("...........selectedRowIds......", typeof selectedRowIds);

  const handleChangePage = (event, newPage) => {
    gotoPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setPageSize(Number(event.target.value));
  };

  const removeByIndexs = (array, indexs) =>
    array.filter((_, i) => !indexs.includes(i));

  const deleteHandler = (event, props) => {
    let rowId = Object.keys(selectedRowIds);
    let deleteInfo = title;

    if (deleteInfo !== undefined) {
      let ids = [];
      let internId = -9;

      if (deleteInfo === "User") {
        data.filter((e, ind) => {
          if (rowId.join("").includes(ind)) {
            ids.push(e.userId);
          }
        });
      } else if (deleteInfo === "Intern-Plan") {
        data.filter((e, ind) => {
          if (rowId.join("").includes(ind)) {
            ids.push(e.internPlan["planId"]);
            internId = e.internPlan["internId"];
          }
        });
      } else if (deleteInfo === "Intern-Goal") {
        data.filter((e, ind) => {
          if (rowId.join("").includes(ind)) {
            ids.push(e.internGoal["goalId"]);
            internId = e.internGoal["internId"];
          }
        });
      } else if (deleteInfo === "Intern-Action") {
        data.filter((e, ind) => {
          if (rowId.join("").includes(ind)) {
            ids.push(e.internAction["actionId"]);
            internId = e.internAction["internId"];
          }
        });
      } else {
        data.filter((e, ind) => {
          if (rowId.join("").includes(ind)) {
            ids.push(e.id);
          }
        });
      }

      if (deleteInfo === "List Of Values") {
        dispatch(deleteLov({ lovId: ids }));
      } else if (deleteInfo === "Goal") {
        dispatch(deleteGoal({ goalId: ids }));
      } else if (deleteInfo === "Plan") {
        dispatch(deletePlan({ planId: ids }));
      } else if (deleteInfo === "Action") {
        dispatch(deleteAction({ goalActionId: ids }));
      } else if (deleteInfo === "User") {
        dispatch(deleteUser({ userId: ids }));
      } else if (deleteInfo === "Mentor" || deleteInfo === "Intern-Mentor") {
        dispatch(deleteMentor({ id: ids }));
      } else if (deleteInfo === "Intern") {
        dispatch(deleteIntern({ internId: ids }));
      } else if (deleteInfo === "QBank") {
        console.log("ids from QBank...", ids);
        dispatch(deleteQuestion({ questionId: ids }));
      } else if (deleteInfo === "Intern-Goal") {
        dispatch(deleteInternGoal({ internGoalId: ids, internId: internId }));
      } else if (deleteInfo === "Intern-Plan") {
        dispatch(deleteInternPlan({ internPlanId: ids, internId: internId }));
      } else if (deleteInfo === "Intern-Action") {
        dispatch(
          deleteInternAction({ internActionId: ids, internId: internId })
        );
      }
    }
    const newData = removeByIndexs(
      data,
      Object.keys(selectedRowIds).map((x) => parseInt(x, 10))
    );
    setData(newData);
  };

  const dispatch = useDispatch();

  const editHandler = (event) => {
    let rowId = Object.keys(selectedRowIds);
    if (rowId.length === 1 && event.isView === true) {
      const newData = data[rowId[0]];
      dispatch(openModal({ initialVal: newData, isOpen: true, isView: true }));
      return { data: newData };
    } else {
      const newData = data[rowId[0]];
      dispatch(openModal({ initialVal: newData, isOpen: true, isView: false }));
      return { data: newData };
    }
  };

  const addHandler = (x, handleProps) => {
    try {
      if (handleProps !== undefined) {
        if (handleProps.forComp === "User") {
          let remData = data.filter((e) => e.userId !== x.userId);
          let unique = remData.filter(
            (e) => e.userId === x.userId || e.userEmail === x.userEmail
          );
          if (unique.length === 0) {
            let allData = remData.concat(x);
            setData(allData);
          }
        } else if (handleProps.forComp === "InternGoal") {
          let { goalId } = x.internGoal;
          let remData = data.filter((e) => e.internGoal["goalId"] !== goalId);
          let allData = remData.concat(x);
          setData(allData);
        } else if (handleProps.forComp === "InternGoalAction") {
          let remData = data.filter((e) => e.actionId !== x.actionId);
          let allData = remData.concat(x);
          setData(allData);
        } else if (handleProps.forComp === "InternPlan") {
          let { planId } = x.internPlan;

          let remData = data.filter((e) => e.internPlan["planId"] !== planId);
          let allData = remData.concat(x);
          setData(allData);
        } else if (handleProps.forComp === "Plan") {
          let remData = data.filter((e) => e.id !== x.id);
          let allData = remData.concat(x);
          let newTemp = [];
          //check for PlanId and Plan Level...
          let noOfRecords = allData.filter((e) => {
            if (e.goalId === x.goalId) {
              let p = parseInt(e.level);
              newTemp.push(p);
            }
          });

          let isCorrectLevel = [...new Set(newTemp)];

          if (isCorrectLevel.length === newTemp.length) {
            setData(allData);
          }
        } else if (handleProps.forComp === "Action") {
          let remData = data.filter((e) => e.id !== x.id);
          let allData = remData.concat(x);
          let newTemp = [];
          //check for PlanId and Plan Level...
          let noOfRecords = allData.filter((e) => {
            if (e.planId === x.planId) {
              let p = parseInt(e.seqNo);
              newTemp.push(p);
            }
          });

          let isCorrectLevel = [...new Set(newTemp)];

          if (isCorrectLevel.length === newTemp.length) {
            setData(allData);
          }
        } else if (handleProps.forComp !== "") {
          let remData = data.filter((e) => e.id !== x.id);
          let allData = remData.concat(x);
          setData(allData);
        }
      } else {
        const newData = data.concat([x]);
        setData(newData);
      }
    } catch (e) {
      console.log("error Occured in Custom Table...", e);
    }
  };

  //on click of row will show the detail view of that record...
  const handleRowClick = (id, value) => {
    //https://github.com/tannerlinsley/react-table/issues/2010
    if (value !== undefined && id !== "") {
      let remData = data.filter((e, acc) => acc == id);
      if (remData.length > 0) {
        dispatch(
          openModal({ initialVal: remData[0], isOpen: true, isView: true })
        );
      }
    }
  };

  // Render the UI for your table

  //get Active Records
  const filterBasedOnGoal = (id) => {
    let activeData = data;
    if (title === "Plan") {
      activeData = filterData.filter(
        (e) => e.goalId === id && e.status === true
      );
    } else if (title === "Action") {
      activeData = filterData.filter((e) => {
        if (
          e.plan !== undefined &&
          e.plan.goalId !== undefined &&
          e.plan.goalId === id &&
          e.status === true
        ) {
          return e;
        }
      });
    }
    // console.log("active data ...", activeData);
    return setData(activeData);
  };

  const filterBasedOnIntern = (id) => {
    let activeData = filterData;
    // console.log("value of dropfilter from customTable...", dropFilter);
    // activeData = filterData.filter((e) => e.internId === dropFilter);

    // if (dropFilter === "SELECT") {
    //   activeData = filterData;
    // }

    return setData(activeData);
  };

  //get Active Records
  const getActiveRecords = (state, title) => {
    let activeData = filterData;
    if (title === "User") {
      activeData = state.user.users.filter((e) => e.userStatus === true);
    } else if (title === "Intern") {
      activeData = state.intern.interns.filter((e) => e.status === true);
    } else if (title === "Goal") {
      activeData = state.goal.goals.filter((e) => e.goalStatus === true);
    } else if (title === "Plan") {
      let { selectedGoal } = state.goal;
      let { plans } = state.plan;
      if (selectedGoal > 0) {
        activeData = plans.filter(
          (e) => e.status === true && selectedGoal === e.goalId
        );
      } else {
        activeData = state.plan.plans.filter((e) => e.status === true);
      }
    } else if (title === "Action") {
      let { goalActions } = state.action;
      let { selectedGoal } = state.goal;
      let { selectedPlan } = state.plan;
      if (selectedPlan > 0 && selectedGoal > 0) {
        activeData = goalActions.filter(
          (e) =>
            e.status === true &&
            selectedPlan === e.planId &&
            selectedGoal === e.plan["goalId"]
        );
      } else if (selectedGoal > 0) {
        activeData = goalActions.filter(
          (e) => e.status === true && selectedGoal === e.plan["goalId"]
        );
      } else if (selectedPlan > 0) {
        activeData = goalActions.filter(
          (e) => e.status === true && selectedPlan === e.planId
        );
      } else {
        console.log("I am going in here in custom Table");
        activeData = state.action.goalActions.filter((e) => e.status === true);
      }
    } else if (title === "Intern-Goal") {
      activeData = state.manageIntern.manageInternGoals.filter(
        (e) => e.status === true
      );
    } else if (title === "Intern-Action") {
      activeData = state.manageIntern.manageInternActions.filter(
        (e) => e.status === true
      );
    } else if (title === "Intern-Plan") {
      activeData = state.manageIntern.manageInternPlans.filter(
        (e) => e.status === true
      );
    }
    // else {
    //   activeData = data.filter((e) => e.status === true);
    // }
    // console.log("active data ...", activeData);
    return setData(activeData);
  };

  //get InActive Records
  const getInActiveRecords = (state, title) => {
    let activeData = filterData;
    if (title === "User") {
      activeData = state.user.users.filter((e) => e.userStatus === false);
    } else if (title === "Intern") {
      activeData = state.intern.interns.filter((e) => e.status === false);
    } else if (title === "Goal") {
      activeData = state.goal.goals.filter((e) => e.goalStatus === false);
    } else if (title === "Plan") {
      let { selectedGoal } = state.goal;
      let { plans } = state.plan;
      if (selectedGoal > 0) {
        activeData = plans.filter(
          (e) => e.status === false && selectedGoal === e.goalId
        );
      } else {
        activeData = state.plan.plans.filter((e) => e.status === false);
      }
    } else if (title === "Action") {
      let { goalActions } = state.action;
      let { selectedGoal } = state.goal;
      let { selectedPlan } = state.plan;
      if (selectedPlan > 0 && selectedGoal > 0) {
        activeData = goalActions.filter(
          (e) =>
            e.status === false &&
            selectedPlan === e.planId &&
            selectedGoal === e.plan["goalId"]
        );
      } else if (selectedGoal > 0) {
        activeData = goalActions.filter(
          (e) => e.status === false && selectedGoal === e.plan["goalId"]
        );
      } else if (selectedPlan > 0) {
        activeData = goalActions.filter(
          (e) => e.status === false && selectedPlan === e.planId
        );
      } else {
        activeData = state.action.goalActions.filter((e) => e.status === false);
      }
    } else if (title === "Intern-Goal") {
      activeData = state.manageIntern.manageInternGoals.filter(
        (e) => e.status === false
      );
    } else if (title === "Intern-Action") {
      activeData = state.manageIntern.manageInternActions.filter(
        (e) => e.status === false
      );
    } else if (title === "Intern-Plan") {
      activeData = state.manageIntern.manageInternPlans.filter(
        (e) => e.status === false
      );
    }
    // else {
    //   activeData = state.filter((e) => e.status === false);
    // }
    // console.log("active data ...", activeData);
    return setData(activeData);
  };

  const resetRecords = () => {
    return setData(dataHub);
  };

  const selectedRecord = () => {
    let rowId = Object.keys(selectedRowIds);
    if (rowId.length === 1) {
      const newData = data[rowId[0]];
      console.log("returnRecord -> newData", newData);
      if (newData.internPlan === undefined && newData) {
        return newData["id"];
      } else if (newData.internPlan !== undefined) {
        return newData["planId"];
      }
    }
  };

  const classes = useStyles();

  return (
    <TableContainer component={Paper} style={{ backgroundColor: "#ffff" }}>
      <TableToolbar
        numSelected={Object.keys(selectedRowIds).length}
        selectedRecord={selectedRecord}
        selectedRowIds={selectedRowIds}
        deleteHandler={deleteHandler}
        editHandler={editHandler}
        addHandler={addHandler}
        filterBasedOnGoal={filterBasedOnGoal}
        filterBasedOnIntern={filterBasedOnIntern}
        getActiveRecords={getActiveRecords}
        getInActiveRecords={getInActiveRecords}
        resetRecords={resetRecords}
        preGlobalFilteredRows={preGlobalFilteredRows}
        setGlobalFilter={setGlobalFilter}
        globalFilter={globalFilter}
        title={title}
        setFilter={setFilter}
        internDrpFilter={internDrpFilter}
      />
      <MaUTable {...getTableProps()} className={classes.table}>
        <TableHead
          style={{
            fontWeight: "bolder",
            fontFamily: `"SF Pro Text", "Myriad Set Pro", "SF Pro Icons", "Helvetica Neue",
            "Helvetica", "Arial", "sans-serif"`,
            color: "#0d0d0d",
            backgroundColor: "#f8f8f8",
          }}
        >
          {headerGroups.map((headerGroup) => (
            <TableRow {...headerGroup.getHeaderGroupProps()}>
              {headerGroup.headers.map((column) => (
                <TableCell
                  {...(column.id === "selection"
                    ? column.getHeaderProps()
                    : column.getHeaderProps(column.getSortByToggleProps()))}
                >
                  {column.render("Header")}
                  {column.id !== "selection" ? (
                    <TableSortLabel
                      active={column.isSorted}
                      // react-table has a unsorted state which is not treated here
                      direction={column.isSortedDesc ? "desc" : "asc"}
                    />
                  ) : null}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableHead>
        <TableBody
          style={{
            backgroundColor: "#ffff",
            fontFamily: `"SF Pro Text", "Myriad Set Pro", "SF Pro Icons", "Helvetica Neue",
            "Helvetica", "Arial", "sans-serif"`,
          }}
        >
          {page.map((row, i) => {
            prepareRow(row);
            return (
              <TableRow
                {...row.getRowProps()}
                style={{ cursor: title !== "" ? "pointer" : "" }}
              >
                {row.cells.map((cell) => {
                  return (
                    <TableCell
                      // align="justify"
                      // size={"small"}
                      // variant="body "
                      {...cell.getCellProps({
                        onClick: (e) => {
                          if (cell.column.id !== "selection" && title !== "") {
                            handleRowClick(row.id, row.values);
                          }
                        },
                      })}
                    >
                      {cell.render("Cell")}
                    </TableCell>
                  );
                })}
              </TableRow>
            );
          })}
        </TableBody>

        <TableFooter style={{ textAlign: "center" }}>
          <TableRow>
            <TablePagination
              rowsPerPageOptions={[
                5,
                10,
                25,
                { label: "All", value: data.length },
              ]}
              colSpan={3}
              count={data.length}
              rowsPerPage={pageSize}
              page={pageIndex}
              SelectProps={{
                inputProps: { "aria-label": "rows per page" },
                native: true,
              }}
              onChangePage={handleChangePage}
              onChangeRowsPerPage={handleChangeRowsPerPage}
              ActionsComponent={TablePaginationActions}
            />
          </TableRow>
        </TableFooter>
      </MaUTable>
      {/* <pre>
        <code>
          {JSON.stringify(
            {
              selectedRowIds,
            },
            null,
            2
          )}
        </code>
      </pre> */}
    </TableContainer>
  );
};

EnhancedTable.propTypes = {
  columns: PropTypes.array.isRequired,
  data: PropTypes.array.isRequired,
  updateMyData: PropTypes.func.isRequired,
  setData: PropTypes.func.isRequired,
  skipPageReset: PropTypes.bool.isRequired,
  title: PropTypes.string.isRequired,
};

export default EnhancedTable;
