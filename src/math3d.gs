proc init_math {
    delete qx;
    delete qy;
    delete qz;
    repeat 4 {
        add 0 to qx;
        add 0 to qy;
        add 0 to qz;
    }
}

proc prep_cam {
    cam_sy = sin(cam_yaw);
    cam_cy = cos(cam_yaw);
    cam_sp = sin(cam_pitch);
    cam_cp = cos(cam_pitch);
    delete f_start;
    delete f_cnt;
    delete f_dist;
    delete f_col;
    delete f_ord;
    delete v_sx;
    delete v_sy;
}

proc emit_world_quad fdist, col {
    local in_cnt = 0;
    local k = 1;
    local dx = 0;
    local dy = 0;
    local dz = 0;
    local tx = 0;
    local tz = 0;
    local ry = 0;
    local rz = 0;
    repeat 4 {
        dx = qx[k] - cam_x;
        dy = qy[k] - cam_y;
        dz = qz[k] - cam_z;
        tx = dx * cam_cy - dz * cam_sy;
        tz = dx * cam_sy + dz * cam_cy;
        ry = dy * cam_cp - tz * cam_sp;
        rz = dy * cam_sp + tz * cam_cp;
        qx[k] = tx;
        qy[k] = ry;
        qz[k] = rz;
        if rz >= 4 { in_cnt += 1; }
        k += 1;
    }
    if in_cnt == 0 { stop_this_script; }
    delete px_buf;
    delete py_buf;
    delete pz_buf;
proc init_math {
    delete qx;
    delete qy;
    delete qz;
    repeat 4 {
        add 0 to qx;
        add 0 to qy;
        add 0 to qz;
    }
}

proc prep_cam {
    cam_sy = sin(cam_yaw);
    cam_cy = cos(cam_yaw);
    cam_sp = sin(cam_pitch);
    cam_cp = cos(cam_pitch);
    delete f_start;
    delete f_cnt;
    delete f_dist;
    delete f_col;
    delete f_edge;
    delete f_type;
    delete f_ord;
    delete v_sx;
    delete v_sy;
}

proc emit_world_quad fdist, col, ecol, ftype {
    local in_cnt = 0;
    local k = 1;
    local dx = 0;
    local dy = 0;
    local dz = 0;
    local tx = 0;
    local tz = 0;
    local ry = 0;
    local rz = 0;
    repeat 4 {
        dx = qx[k] - cam_x;
        dy = qy[k] - cam_y;
        dz = qz[k] - cam_z;
        tx = dx * cam_cy - dz * cam_sy;
        tz = dx * cam_sy + dz * cam_cy;
        ry = dy * cam_cp - tz * cam_sp;
        rz = dy * cam_sp + tz * cam_cp;
        qx[k] = tx;
        qy[k] = ry;
        qz[k] = rz;
        if rz >= 6 { in_cnt += 1; }
        k += 1;
    }
    if in_cnt == 0 { stop_this_script; }
    delete px_buf;
    delete py_buf;
    delete pz_buf;
    local nxt = 0;
    local az = 0;
    local bz = 0;
    local a_in = 0;
proc init_math {
    delete qx;
    delete qy;
    delete qz;
    repeat 4 {
        add 0 to qx;
        add 0 to qy;
        add 0 to qz;
    }
}

proc prep_cam {
    cam_sy = sin(cam_yaw);
    cam_cy = cos(cam_yaw);
    cam_sp = sin(cam_pitch);
    cam_cp = cos(cam_pitch);
    delete f_start;
    delete f_cnt;
    delete f_dist;
    delete f_col;
    delete f_edge;
    delete f_type;
    delete f_ord;
    delete v_sx;
    delete v_sy;
}

proc emit_world_quad fdist, col, ecol, ftype {
    local in_cnt = 0;
    local k = 1;
    local dx = 0;
    local dy = 0;
    local dz = 0;
    local tx = 0;
    local tz = 0;
    local ry = 0;
    local rz = 0;
    repeat 4 {
        dx = qx[k] - cam_x;
        dy = qy[k] - cam_y;
        dz = qz[k] - cam_z;
        tx = dx * cam_cy - dz * cam_sy;
        tz = dx * cam_sy + dz * cam_cy;
        ry = dy * cam_cp - tz * cam_sp;
        rz = dy * cam_sp + tz * cam_cp;
        qx[k] = tx;
        qy[k] = ry;
        qz[k] = rz;
        if rz >= 6 { in_cnt += 1; }
        k += 1;
    }
    if in_cnt == 0 { stop_this_script; }
    delete px_buf;
    delete py_buf;
    delete pz_buf;
    local nxt = 0;
    local az = 0;
    local bz = 0;
    local a_in = 0;
    local b_in = 0;
    local t = 0;
    if in_cnt == 4 {
        k = 1;
        repeat 4 {
            add qx[k] to px_buf;
            add qy[k] to py_buf;
            add qz[k] to pz_buf;
            k += 1;
        }
    } else {
        k = 1;
        repeat 4 {
            nxt = k + 1;
            if nxt > 4 { nxt = 1; }
            az = qz[k];
            bz = qz[nxt];
            if az >= 6 { a_in = 1; } else { a_in = 0; }
            if bz >= 6 { b_in = 1; } else { b_in = 0; }
            if a_in == 1 and b_in == 1 {
                add qx[nxt] to px_buf;
                add qy[nxt] to py_buf;
                add qz[nxt] to pz_buf;
            } elif a_in == 1 and b_in == 0 {
                t = (6 - az) / (bz - az);
                add (qx[k] + (qx[nxt] - qx[k]) * t) to px_buf;
                add (qy[k] + (qy[nxt] - qy[k]) * t) to py_buf;
                add 6 to pz_buf;
            } elif a_in == 0 and b_in == 1 {
                t = (6 - az) / (bz - az);
                add (qx[k] + (qx[nxt] - qx[k]) * t) to px_buf;
                add (qy[k] + (qy[nxt] - qy[k]) * t) to py_buf;
                add 6 to pz_buf;
                add qx[nxt] to px_buf;
                add qy[nxt] to py_buf;
                add qz[nxt] to pz_buf;
            }
            k += 1;
        }
    }
    local nv = length px_buf;
    if nv < 3 { stop_this_script; }
    delete sx_tmp;
    delete sy_tmp;
    local min_x = 9999;
    local max_x = -9999;
    local min_y = 9999;
    local max_y = -9999;
    local inv_z = 0;
    local sx = 0;
    local sy = 0;
    k = 1;
    repeat nv {
        inv_z = 240 / pz_buf[k];
        sx = px_buf[k] * inv_z;
        sy = py_buf[k] * inv_z;
        if sx < min_x { min_x = sx; }
        if sx > max_x { max_x = sx; }
        if sy < min_y { min_y = sy; }
        if sy > max_y { max_y = sy; }
        add sx to sx_tmp;
        add sy to sy_tmp;
        k += 1;
    }
    if max_x < -244 or min_x > 244 or max_y < -184 or min_y > 184 {
        stop_this_script;
    }
    local start_v = (length v_sx) + 1;
    k = 1;
    repeat nv {
        add sx_tmp[k] to v_sx;
        add sy_tmp[k] to v_sy;
        k += 1;
    }
    add start_v to f_start;
    add nv to f_cnt;
    add $fdist to f_dist;
    add $col to f_col;
    add $ecol to f_edge;
    add $ftype to f_type;
    local fidx = length f_start;
    add fidx to f_ord;
}
