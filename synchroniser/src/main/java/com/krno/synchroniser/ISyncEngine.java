package com.krno.synchroniser;

import com.krno.synchroniser.gis.generated.AuthException;

import java.io.IOException;

public interface ISyncEngine {

    void sync() throws AuthException, IOException, InterruptedException, IllegalAccessException;
}
